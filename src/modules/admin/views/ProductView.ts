import { getProductById } from "@/modules/products/actions/get-product-by-id.action";
import { getCategoriesAction } from "@/modules/categories/actions";
import { getProductBrandsAction } from "@/modules/product-brands/actions";
import { useQuery } from "@tanstack/vue-query";
import { defineComponent, watch, watchEffect } from "vue";
import { useRouter } from "vue-router";
import { useFieldArray, useForm } from 'vee-validate';
import * as yup from 'yup';
import CustomInput from "@/modules/common/components/CustomInput.vue";
import CustomTextArea from "@/modules/common/components/CustomTextArea.vue";
import type { Image } from "@/modules/products/interfaces/product.interface";

const validationSchema = yup.object({
  code: yup.string().required('El código es requerido').min(3),
  application: yup.string().required(),
  stock: yup.number().min(0, 'El stock no puede ser negativo'),
  active: yup.boolean(),
  webEnabled: yup.boolean(),
  ubication: yup.string(),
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

    const { data: product, isError, isLoading } = useQuery({
      queryKey: ['products', props.id],
      queryFn: () => getProductById(props.id),
      retry: false,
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
    const [ubication, ubicationAttrs] = defineField('ubication');
    const [categoryId, categoryIdAttrs] = defineField('category.id');
    const [productBrandId, productBrandIdAttrs] = defineField('productBrand.id');
    // const [price, priceAttrs] = defineField('price');

    const { fields: images } = useFieldArray<Image>('images')

    const onSubmit = handleSubmit((values) => {
      console.log('Form submitted with values:', values);
    });

    watchEffect(() => {
      if (isError.value && !isLoading.value) {
        router.replace({ name: 'admin-products' })
      }
    });

    watch(product, () => {
      if (!product) return

      resetForm({
        values: product.value
      });

    }, {
      deep: true,
      immediate: true
    });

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
      ubication,
      ubicationAttrs,
      categoryId,
      categoryIdAttrs,
      productBrandId,
      productBrandIdAttrs,
      // price,
      // priceAttrs,
      images,
      // Getters
      categories,
      productBrands,
      allPosition: ['DELANTERO', 'TRASERO'],

      //actions
      onSubmit
    }

  },
});
