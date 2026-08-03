import { getProductById } from "@/modules/products/actions/get-product-by-id.action";
import { getCategoriesAction } from "@/modules/categories/actions";
import { getProductBrandsAction } from "@/modules/product-brands/actions";
import { useMutation, useQuery } from "@tanstack/vue-query";
import { defineComponent, ref, watch, watchEffect } from "vue";
import { useRouter } from "vue-router";
import { useFieldArray, useForm } from 'vee-validate';
import * as yup from 'yup';
import CustomInput from "@/modules/common/components/CustomInput.vue";
import CustomTextArea from "@/modules/common/components/CustomTextArea.vue";
import type { Image } from "@/modules/products/interfaces/product.interface";
import { createUpdateProductAction } from "@/modules/products/actions";
import { useToast } from "vue-toastification";

const validationSchema = yup.object({
  code: yup.string().required('El código es requerido').min(3),
  application: yup.string().required(),
  stock: yup.number().min(0, 'El stock no puede ser negativo'),
  active: yup.boolean(),
  webEnabled: yup.boolean(),
  ubication: yup.string().nullable(),
  price: yup.number().min(0),
  category: yup.object({
    id: yup.number().required('La categoría es requerida'),
  }),
  productBrand: yup.object({
    id: yup.number().required('La marca es requerida'),
  }),
});

export default defineComponent({
  components: {
    CustomInput,
    CustomTextArea
  },
  props: {
    id: {
      type: String,
      required: true,
    },
  },
  setup(props) {

    const router = useRouter();
    const toast = useToast();

    const { data: product, isError, isLoading, refetch } = useQuery({
      queryKey: ['products', props.id],
      queryFn: () => getProductById(props.id),
      retry: false,
    });

    const { mutate, isSuccess: isUpdateSuccess, data: updatedProduct, isPending } = useMutation({
      mutationFn: createUpdateProductAction,
    });

    const { data: categories } = useQuery({
      queryKey: ['categories'],
      queryFn: () => getCategoriesAction(),
    });

    const { data: productBrands } = useQuery({
      queryKey: ['product-brands'],
      queryFn: () => getProductBrandsAction(),
    });

    const { values, defineField, errors, handleSubmit, resetForm, meta } = useForm({
      validationSchema,
      initialValues: product.value
    });

    const [code, codeAttrs] = defineField('code');
    const [stock, stockAttrs] = defineField('stock');
    const [active, activeAttrs] = defineField('active');
    const [webEnabled, webEnabledAttrs] = defineField('webEnabled');
    const [application, applicationAttrs] = defineField('application');
    const [description, descriptionAttrs] = defineField('description');
    const [dimensions, dimensionsAttrs] = defineField('dimensions');
    const [ubication, ubicationAttrs] = defineField('ubication');
    const [categoryId, categoryIdAttrs] = defineField('category.id');
    const [productBrandId, productBrandIdAttrs] = defineField('productBrand.id');
    // const [price, priceAttrs] = defineField('price');

    const { fields: images } = useFieldArray<Image>('images')
    const imageFiles = ref<File[]>([]);

    const withStringDimensions = <T extends { dimensions?: unknown }>(p?: T | null) => {
      if (!p) return undefined;
      const { dimensions } = p;
      if (dimensions == null || typeof dimensions === 'string') return p;
      return { ...p, dimensions: JSON.stringify(dimensions) };
    };

    const parseDimensions = (value: unknown) => {
      if (value == null || value === '') return null;
      if (typeof value !== 'string') return value;
      try {
        return JSON.parse(value);
      } catch {
        toast.error('Dimensiones inválidas: debe ser un JSON válido');
        throw new Error('Invalid dimensions JSON');
      }
    };

    const onSubmit = handleSubmit((values) => {
      let dimensions;
      try {
        dimensions = parseDimensions(values.dimensions);
      } catch {
        return;
      }

      mutate({ ...values, dimensions });
    });

    const formatMoney = (value: unknown) => {
      if (value === null || value === undefined || value === '') return '—';
      const num = Number(value);
      if (Number.isNaN(num)) return String(value);
      return new Intl.NumberFormat('es-AR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(num);
    };

    const formatPercent = (value: unknown) => {
      if (value === null || value === undefined || value === '') return '—';
      const num = Number(value);
      if (Number.isNaN(num)) return String(value);
      return `${num}%`;
    };

    const onFileChanged = (event: Event) => {
      const fileInput = event.target as HTMLInputElement;
      const fileList = fileInput.files;

      if (!fileList) return;
      if (fileList.length === 0) return;

      for (const imageFile of fileList) {
        imageFiles.value.push(imageFile);
      }

    };

    watchEffect(() => {
      if (isError.value && !isLoading.value) {
        router.replace({ name: 'admin-products' })
      }
    });

    watch(product, () => {
      if (!product) return

      resetForm({
        values: withStringDimensions(product.value)
      });

    }, {
      deep: true,
      immediate: true
    });

    watch(isUpdateSuccess, (value) => {
      if (!value) return

      toast.success('Producto actualizado correctamente');
      router.replace(`/admin/product/${updatedProduct.value!.id}`);

      resetForm({
        values: withStringDimensions(updatedProduct.value)
      });

    });

    watch(
      () => props.id,
      () => {
        refetch();
      }
    );

    return {
      // properties
      values,
      errors,
      meta,

      product,
      code,
      codeAttrs,
      stock,
      stockAttrs,
      active,
      activeAttrs,
      webEnabled,
      webEnabledAttrs,
      application,
      applicationAttrs,
      description,
      descriptionAttrs,
      dimensions,
      dimensionsAttrs,
      ubication,
      ubicationAttrs,
      categoryId,
      categoryIdAttrs,
      productBrandId,
      productBrandIdAttrs,
      // price,
      // priceAttrs,
      images,
      imageFiles,
      formatMoney,
      formatPercent,
      // Getters
      categories,
      productBrands,
      allPosition: ['DELANTERO', 'TRASERO'],

      isPending,

      //actions
      onSubmit,
      onFileChanged,
      temporalImageUrl: (imageFile: File) => {
        return URL.createObjectURL(imageFile);
      }
    }

  },
});
