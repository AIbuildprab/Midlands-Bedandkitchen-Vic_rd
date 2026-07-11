export const AURARUSH_PHONE_E164 = "+447793113035";
export const AURARUSH_PHONE_DISPLAY = "+44 7793 113035";
export const AURARUSH_WHATSAPP_PHONE = "447793113035";

export function aurarushWhatsappUrl(text = "") {
  return `https://api.whatsapp.com/send?phone=${AURARUSH_WHATSAPP_PHONE}&text=${encodeURIComponent(text)}`;
}
