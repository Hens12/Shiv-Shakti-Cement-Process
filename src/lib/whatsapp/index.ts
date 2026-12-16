export function generateWhatsAppUrl(phone: string, message: string): string {
  const cleaned = phone.replace(/[^0-9]/g, '')
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${cleaned}?text=${encoded}`
}

export function formatConfigMessage(config: {
  wallLength: number
  wallHeight: number
  unit: string
  panelDesign: string
  topDesign: string | null
  postHeight: number
  panelCount: number
  postCount: number
}): string {
  let msg = `Hello, I am interested in your Compound Wall.\n\n`
  msg += `My configuration:\n\n`
  msg += `Length: ${config.wallLength} ${config.unit}\n`
  msg += `Height: ${config.wallHeight} ${config.unit}\n`
  msg += `Panel Design: ${config.panelDesign}\n`
  if (config.topDesign) msg += `Top Design: ${config.topDesign}\n`
  msg += `Post Height: ${config.postHeight} ${config.unit}\n`
  msg += `Total Panels: ${config.panelCount}\n`
  msg += `Total Posts: ${config.postCount}\n`
  msg += `\nPlease provide quotation.`
  return msg
}

export function formatProductEnquiry(productName: string): string {
  return `Hello, I am interested in your ${productName}. Please provide more details and pricing.`
}
