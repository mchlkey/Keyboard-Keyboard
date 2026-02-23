const scriptURL = 'https://script.google.com/macros/s/AKfycbwRP5FhgDfgKne3Kk0Hzs0bbZTXSQ9wuuNr1OzYt5lWCk41_s8ZQWsdxvZnWotVtbbB/exec'

const form = document.forms['contact-form']

form.addEventListener('submit', e => {
  e.preventDefault()
  fetch(scriptURL, { method: 'POST', body: new FormData(form)})
  .then(response => alert("Thank you! Form is submitted" ))
  .then(() => { window.location.reload(); })
  .catch(error => console.error('Error!', error.message))
})