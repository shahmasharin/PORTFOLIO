export const email = 'sharinshahmaa@gmail.com'

export const details = [
  ['Email', email, `mailto:${email}`],
  ['LinkedIn', 'linkedin.com/in/shahmasharin', 'https://www.linkedin.com/in/shahmasharin'],
  ['GitHub', 'github.com/shahmasharin', 'https://github.com/shahmasharin'],
  ['Based in', 'Kozhikode, Kerala'],
]

export function mailto(subject) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent('Hi Shahma,\r\n\r\n')}`
}
