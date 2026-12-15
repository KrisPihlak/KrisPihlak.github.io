<script setup lang="ts">
import { computed, onMounted, reactive, ref } from "vue";
import { sendInquiry, type InquiryResult } from "../services/contact";

const form = reactive({ name: "", email: "", message: "", website: "" });
const busy = ref(false);
const ready = ref(false);
onMounted(() => {
  ready.value = true;
});
const result = ref<InquiryResult | null>(null);
const errors = {
  invalid:
    "Please check your name, email, and message. Messages can be up to 3,000 characters.",
  limited: "Too many messages have been sent recently. Please try again later.",
  unavailable:
    "Your message could not be sent. Your draft is still here — please try again shortly.",
};
const errorMessage = computed(() =>
  result.value && result.value !== "sent" ? errors[result.value] : "",
);

async function submit() {
  if (busy.value) return;
  busy.value = true;
  result.value = null;
  try {
    result.value = await sendInquiry({ ...form });
    if (result.value === "sent")
      Object.assign(form, { name: "", email: "", message: "", website: "" });
  } finally {
    busy.value = false;
  }
}
</script>

<template>
  <div class="contact-content">
    <div v-if="result === 'sent'" class="contact-success" role="status">
      <p>Thanks for getting in touch. Your message has been sent.</p>
      <button
        class="text-link contact-reset"
        type="button"
        @click="result = null"
      >
        Write another message <span aria-hidden="true">↗</span>
      </button>
    </div>
    <form
      v-else
      class="contact-form"
      :aria-busy="busy"
      @submit.prevent="submit"
    >
      <fieldset :disabled="!ready || busy">
        <legend class="visually-hidden">Send an inquiry to Kris Pihlak</legend>
        <div class="contact-fields">
          <label for="contact-name"
            >Name
            <input
              id="contact-name"
              v-model="form.name"
              name="name"
              autocomplete="name"
              maxlength="80"
              required
            />
          </label>
          <label for="contact-email"
            >Email
            <input
              id="contact-email"
              v-model="form.email"
              name="email"
              type="email"
              autocomplete="email"
              maxlength="254"
              required
            />
          </label>
        </div>
        <label for="contact-message"
          >Message
          <textarea
            id="contact-message"
            v-model="form.message"
            name="message"
            rows="6"
            maxlength="3000"
            aria-describedby="contact-privacy"
            required
          ></textarea>
        </label>
        <div class="contact-trap" aria-hidden="true">
          <label for="contact-website"
            >Website
            <input
              id="contact-website"
              v-model="form.website"
              name="website"
              tabindex="-1"
              autocomplete="off"
            />
          </label>
        </div>
        <p id="contact-privacy" class="contact-privacy">
          Your message is sent to my inbox. I’ll use your email address to
          reply.
        </p>
        <p v-if="errorMessage" class="contact-error" role="alert">
          {{ errorMessage }}
        </p>
        <button class="contact-submit" type="submit">
          {{ busy ? "Sending…" : "Send message" }}
          <span v-if="!busy" aria-hidden="true">↗</span>
        </button>
      </fieldset>
    </form>
  </div>
</template>
