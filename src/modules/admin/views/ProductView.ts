import { getProductById } from "@/modules/products/actions/get-product-by-id.action";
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

    const { values, defineField, errors, handleSubmit, resetForm } = useForm({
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
    const [categoryName, categoryNameAttrs] = defineField('category.name');
    const [productBrandName, productBrandNameAttrs] = defineField('productBrand.name');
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
      categoryName,
      categoryNameAttrs,
      productBrandName,
      productBrandNameAttrs,
      // price,
      // priceAttrs,
      images,
      // Getters
      allPosition: ['DELANTERO', 'TRASERO'],

      //actions
      onSubmit
    }

  },
});
