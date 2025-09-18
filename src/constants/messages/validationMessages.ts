export const validationMessages = {
    required: 'این فیلد الزامی است.',
    minLength: (min: number) => `حداقل طول باید ${min} کاراکتر باشد.`,
    maxLength: (max: number) => `حداکثر طول باید ${max} کاراکتر باشد.`,
    regex: (value: string) => `${value} معتبر نیست`,
    email: 'لطفا یک ایمیل معتبر وارد کنید.',
    mobile: 'شماره موبایل معتبر نیست',
}
