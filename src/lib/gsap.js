import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register once, import everywhere from this module so plugin registration
// and global defaults live in a single place.
gsap.registerPlugin(ScrollTrigger)

gsap.defaults({ ease: 'power3.out', duration: 0.8 })

export { gsap, ScrollTrigger }
