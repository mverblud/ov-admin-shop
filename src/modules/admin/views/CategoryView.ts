import { getCategoryById } from '@/modules/categories/actions/get-category-by-id.action'
import { useQuery } from '@tanstack/vue-query'
import { defineComponent, watch, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import { useForm } from 'vee-validate'
import * as yup from 'yup'
import CustomInput from '@/modules/common/components/CustomInput.vue'

const validationSchema = yup.object({
  name: yup.string().required('El nombre es requerido').min(3),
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
      data: category,
      isError,
      isLoading,
    } = useQuery({
      queryKey: ['categories', props.id],
      queryFn: () => getCategoryById(props.id),
      retry: false,
    })

    const { values, defineField, errors, handleSubmit, resetForm } = useForm({
      validationSchema,
      initialValues: category.value,
    })

    const [name, nameAttrs] = defineField('name')
    const [active, activeAttrs] = defineField('active')

    const onSubmit = handleSubmit((values) => {
      console.log('Form submitted with values:', values)
    })

    watchEffect(() => {
      if (isError.value && !isLoading.value) {
        router.replace({ name: 'admin-categories' })
      }
    })

    watch(
      category,
      () => {
        if (!category) return

        resetForm({
          values: category.value,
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

      category,
      name,
      nameAttrs,
      active,
      activeAttrs,

      //actions
      onSubmit,
    }
  },
})
