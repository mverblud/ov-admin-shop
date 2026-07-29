import { getProductBrandById } from '@/modules/product-brands/actions/get-product-brand-by-id.action'
import { useQuery } from '@tanstack/vue-query'
import { defineComponent, watch, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import { useForm } from 'vee-validate'
import * as yup from 'yup'
import CustomInput from '@/modules/common/components/CustomInput.vue'

const validationSchema = yup.object({
  name: yup.string().required('El nombre es requerido').min(3),
  prefixName: yup.string().nullable(),
  active: yup.boolean(),
})

export default defineComponent({
  components: {
    CustomInput,
  },
  props: {
    id: {
      type: String,
      required: true,
    },
  },
  setup(props) {
    const router = useRouter()

    const {
      data: productBrand,
      isError,
      isLoading,
    } = useQuery({
      queryKey: ['product-brands', props.id],
      queryFn: () => getProductBrandById(props.id),
      retry: false,
    })

    const { values, defineField, errors, handleSubmit, resetForm } = useForm({
      validationSchema,
      initialValues: productBrand.value,
    })

    const [name, nameAttrs] = defineField('name')
    const [prefixName, prefixNameAttrs] = defineField('prefixName')
    const [active, activeAttrs] = defineField('active')

    const onSubmit = handleSubmit((values) => {
      console.log('Form submitted with values:', values)
    })

    watchEffect(() => {
      if (isError.value && !isLoading.value) {
        router.replace({ name: 'admin-product-brands' })
      }
    })

    watch(
      productBrand,
      () => {
        if (!productBrand) return

        resetForm({
          values: productBrand.value,
        })
      },
      {
        deep: true,
        immediate: true,
      },
    )

    return {
      // properties
      values,
      errors,

      productBrand,
      name,
      nameAttrs,
      prefixName,
      prefixNameAttrs,
      active,
      activeAttrs,

      //actions
      onSubmit,
    }
  },
})
