<template>
  <div class="register">
    <h1>Register</h1>

    <div class="form-group">
      <label>Email</label>
      <input
        type="email"
        v-model="email"
        :class="getFieldClass(email, emailError)"
        placeholder="your@email.com"
      />
      <p v-if="emailError" class="field-error">{{ emailError }}</p>
    </div>

    <div class="form-group">
      <label>Password</label>
      <div class="password-row">
        <input
          type="password"
          v-model="password"
          :class="getPasswordClass()"
          placeholder="At least 8 characters"
        />
        <ul class="criteria-list">
          <li :class="passwordChecks.length ? 'ok' : 'fail'">Length at least 8</li>
          <li :class="passwordChecks.digit ? 'ok' : 'fail'">Digits</li>
          <li :class="passwordChecks.lower ? 'ok' : 'fail'">Lowercase letters</li>
          <li :class="passwordChecks.upper ? 'ok' : 'fail'">Uppercase letters</li>
          <li :class="passwordChecks.special ? 'ok' : 'fail'">Special characters</li>
        </ul>
      </div>
    </div>

    <div class="form-group checkbox-group">
      <label>
        <input type="checkbox" v-model="agreement" />
        I agree with license agreement
      </label>
    </div>

    <button
      class="submit-btn"
      :disabled="!canSubmit"
      @click="onSubmit"
    >
      Register
    </button>

    <p v-if="isSubmitted" class="success">Registration successful!</p>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useField, useForm } from 'vee-validate'
import * as yup from 'yup'

const passwordSchema = yup
  .string()
  .required('Password is required')
  .min(8, 'Password must be at least 8 characters')
  .matches(/[0-9]/, 'Password must contain a digit')
  .matches(/[a-z]/, 'Password must contain a lowercase letter')
  .matches(/[A-Z]/, 'Password must contain an uppercase letter')
  .matches(/[^A-Za-z0-9]/, 'Password must contain a special character')

const schema = yup.object({
  email: yup.string().required('Email is required').email('Invalid email'),
  password: passwordSchema
})

const { meta } = useForm({
  validationSchema: schema
})

const { value: email, errorMessage: emailError } = useField('email')
const { value: password } = useField('password')

const agreement = ref(false)
const isSubmitted = ref(false)

const passwordChecks = computed(() => {
  const value = password.value || ''
  return {
    length: value.length >= 8,
    digit: /[0-9]/.test(value),
    lower: /[a-z]/.test(value),
    upper: /[A-Z]/.test(value),
    special: /[^A-Za-z0-9]/.test(value)
  }
})

const isPasswordValid = computed(() => {
  const checks = passwordChecks.value
  return checks.length && checks.digit && checks.lower && checks.upper && checks.special
})

const canSubmit = computed(() => {
  return meta.value.valid && agreement.value && isPasswordValid.value
})

function getFieldClass(value, error) {
  if (!value || value === '') {
    return ''
  }
  if (error) {
    return 'invalid'
  }
  return 'valid'
}

function getPasswordClass() {
  if (!password.value || password.value === '') {
    return ''
  }
  if (isPasswordValid.value) {
    return 'valid'
  }
  return 'invalid'
}

function onSubmit() {
  isSubmitted.value = true
}
</script>

<style scoped>
h1 {
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 20px;
}

label {
  display: block;
  margin-bottom: 6px;
  font-weight: bold;
}

input[type="email"],
input[type="password"] {
  width: 100%;
  padding: 10px;
  border: 2px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

input.valid {
  border-color: #2ecc71;
}

input.invalid {
  border-color: #e74c3c;
}

.password-row {
  display: flex;
  gap: 20px;
  align-items: flex-start;
}

.password-row input {
  flex-grow: 1;
}

.criteria-list {
  list-style: none;
  padding: 0;
  margin: 0;
  font-size: 13px;
  min-width: 200px;
}

.criteria-list li {
  padding: 2px 0;
}

.criteria-list li.ok {
  color: #2ecc71;
}

.criteria-list li.fail {
  color: #e74c3c;
}

.field-error {
  color: #e74c3c;
  font-size: 13px;
  margin-top: 4px;
}

.checkbox-group label {
  font-weight: normal;
  cursor: pointer;
}

.submit-btn {
  padding: 12px 24px;
  background-color: #4a90e2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.submit-btn:disabled {
  background-color: #aaa;
  cursor: not-allowed;
}

.success {
  margin-top: 15px;
  color: #2ecc71;
}
</style>