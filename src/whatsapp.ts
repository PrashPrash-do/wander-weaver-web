export const bookOnWhatsApp = (about = 'your car rental services') => {
  const text = `Hi! I'm interested in ${about}. Could you please share more information?`;
  window.open(`https://wa.me/918660666855?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
};
export const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
