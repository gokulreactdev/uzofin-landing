// joins truthy class names, e.g. clsx('a', cond && 'b')
export default function clsx(...args) {
  return args.filter(Boolean).join(' ')
}
