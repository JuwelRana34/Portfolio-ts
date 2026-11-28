import { buttonVariants } from '#/components/ui/button'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/_public/')({ component: Home })

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white">
      {/* Hero Section */}
      {/* <section className="py-20 md:py-32 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          Juwel Rana
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8">
          Full-Stack Developer | Crafting seamless web experiences
        </p>
        <Link
          to="/projects"
          className={buttonVariants({ variant: 'default', size: 'lg' }) + ' rounded-full shadow-lg'}
        >
          View My Work
        </Link>
      </section> */}

      {/* About Me Section */}
      <section className="py-16 md:py-24 bg-gray-900/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-purple-400">
            About Me
          </h2>
          <p className="text-lg leading-relaxed text-gray-300 mb-4">
            Hello! I'm Juwel Rana, a passionate Full-Stack Developer with a knack for building robust and scalable web applications. I thrive on bringing ideas to life, from conceptualization to deployment, always focusing on user experience and clean code.
          </p>
          <p className="text-lg leading-relaxed text-gray-300">
            With a solid foundation in modern web technologies, I specialize in both front-end and back-end development. My goal is to create impactful digital solutions that are not only functional but also intuitive and visually appealing.
          </p>
        </div>
      </section>

    </div>
  )
}
