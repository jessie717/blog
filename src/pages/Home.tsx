import * as React from 'react'
import { Container } from '@/components/Container'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Briefcase, Mail, Twitter, Github, Linkedin, Instagram, Code2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

function SocialLink({ icon: Icon, href }: { icon: any; href: string }) {
  return (
    <a href={href} className="group -m-1 p-1" target="_blank" rel="noreferrer">
      <Icon className="h-6 w-6 fill-zinc-500 transition group-hover:fill-zinc-600 dark:fill-zinc-400 dark:group-hover:fill-zinc-300" />
    </a>
  )
}

function Article({ article }: { article: any; key?: React.Key }) {
  return (
    <article className="group relative flex flex-col items-start">
      <h2 className="text-base font-semibold tracking-tight text-zinc-800 dark:text-zinc-100">
        <div className="absolute -inset-x-4 -inset-y-6 z-0 scale-95 bg-zinc-50 opacity-0 transition group-hover:scale-100 group-hover:opacity-100 dark:bg-zinc-800/50 sm:-inset-x-6 sm:rounded-2xl" />
        <Link to={`/articles/${article.slug}`}>
          <span className="absolute -inset-x-4 -inset-y-6 z-20 sm:-inset-x-6 sm:rounded-2xl" />
          <span className="relative z-10">{article.title}</span>
        </Link>
      </h2>
      <time
        className="relative z-10 order-first mb-3 flex items-center text-sm text-zinc-400 dark:text-zinc-500 pl-3.5"
        dateTime={article.date}
      >
        <span className="absolute inset-y-0 left-0 flex items-center" aria-hidden="true">
          <span className="h-4 w-0.5 rounded-full bg-zinc-200 dark:bg-zinc-500" />
        </span>
        {article.date}
      </time>
      <p className="relative z-10 mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        {article.description}
      </p>
      <div aria-hidden="true" className="relative z-10 mt-4 flex items-center text-sm font-medium text-teal-500">
        Read article
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="ml-1 h-4 w-4 stroke-current">
          <path d="M6.75 5.75 9.25 8l-2.5 2.25" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </article>
  )
}

function Resume() {
  const resume = [
    { company: 'Planetaria', title: 'CEO', logo: 'https://picsum.photos/seed/planetaria/40/40', start: '2019', end: 'Present' },
    { company: 'Airbnb', title: 'Product Designer', logo: 'https://picsum.photos/seed/airbnb/40/40', start: '2014', end: '2018' },
    { company: 'Facebook', title: 'iOS Software Engineer', logo: 'https://picsum.photos/seed/facebook/40/40', start: '2011', end: '2014' },
    { company: 'Starbucks', title: 'Shift Supervisor', logo: 'https://picsum.photos/seed/starbucks/40/40', start: '2008', end: '2011' },
  ]

  return (
    <Card className="p-6">
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <Briefcase className="h-6 w-6 flex-none" />
        <span className="ml-3">Work</span>
      </h2>
      <ol className="mt-6 space-y-4">
        {resume.map((role, roleIndex) => (
          <li key={roleIndex} className="flex gap-4">
            <div className="relative mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-full shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
              <img src={role.logo} alt="" className="h-7 w-7 rounded-full" referrerPolicy="no-referrer" />
            </div>
            <dl className="flex flex-auto flex-wrap gap-x-2">
              <dt className="sr-only">Company</dt>
              <dd className="w-full flex-none text-sm font-medium text-zinc-900 dark:text-zinc-100">
                {role.company}
              </dd>
              <dt className="sr-only">Role</dt>
              <dd className="text-xs text-zinc-500 dark:text-zinc-400">
                {role.title}
              </dd>
              <dt className="sr-only">Date</dt>
              <dd className="ml-auto text-xs text-zinc-400 dark:text-zinc-500" aria-label={`${role.start} until ${role.end}`}>
                <time dateTime={role.start}>{role.start}</time> <span aria-hidden="true">—</span> <time dateTime={role.end}>{role.end}</time>
              </dd>
            </dl>
          </li>
        ))}
      </ol>
      <Button variant="secondary" className="group mt-6 w-full">
        Download CV
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="ml-2 h-4 w-4 stroke-zinc-400 transition group-active:stroke-zinc-600 dark:group-hover:stroke-zinc-50 dark:group-active:stroke-zinc-50">
          <path d="M4.75 8.75 8 12.25m0 0 3.25-3.5M8 12.25v-8.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Button>
    </Card>
  )
}

function Newsletter() {
  return (
    <Card className="p-6">
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <Mail className="h-6 w-6 flex-none" />
        <span className="ml-3">Stay up to date</span>
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Get notified when I publish something new, and unsubscribe at any time.
      </p>
      <form className="mt-6 flex gap-2">
        <Input type="email" placeholder="Email address" aria-label="Email address" required className="min-w-0 flex-auto" />
        <Button type="submit" className="flex-none">Join</Button>
      </form>
    </Card>
  )
}

function TechStack() {
  const skills = [
    { name: 'JavaScript / TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
    { name: 'React / Next.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
    { name: 'Tailwind CSS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
  ]
  return (
    <Card className="p-6">
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <Code2 className="h-6 w-6 flex-none" />
        <span className="ml-3">Tech Stack</span>
      </h2>
      <ul className="mt-6 space-y-4">
        {skills.map((skill, idx) => (
          <li key={idx} className="flex gap-4 items-center">
            <div className="relative flex h-10 w-10 flex-none items-center justify-center rounded-full shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
              <img src={skill.logo} alt="" className="h-6 w-6" referrerPolicy="no-referrer" />
            </div>
            <span className="flex-auto text-sm font-medium text-zinc-900 dark:text-zinc-100">{skill.name}</span>
          </li>
        ))}
      </ul>
    </Card>
  )
}

function Photos() {
  let rotations = ['rotate-2', '-rotate-2', 'rotate-2', 'rotate-2', '-rotate-2']
  return (
    <div className="mt-16 sm:mt-20">
      <div className="-my-4 flex justify-center gap-5 overflow-hidden py-4 sm:gap-8">
        {[1, 2, 3, 4, 5].map((image, imageIndex) => (
          <Link to="/photography" key={image} className={cn(
            'relative aspect-[9/10] w-44 flex-none overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800 sm:w-72 sm:rounded-2xl transition duration-300 hover:scale-105 hover:z-10 hover:rotate-0',
            rotations[imageIndex % rotations.length]
          )}>
            <img
              src={`https://picsum.photos/seed/photo${imageIndex}/400/500`}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
          </Link>
        ))}
      </div>
    </div>
  )
}

export default function Home() {
  const articles = [
    {
      slug: 'crafting-a-design-system',
      title: 'Crafting a design system for a multiplanetary future',
      date: 'September 2, 2022',
      description: 'Most companies try to stay ahead of the curve when it comes to visual design, but for Planetaria we needed to create a brand that would still inspire us 100 years from now when humanity has spread across our entire solar system.',
    },
    {
      slug: 'introducing-animaginary',
      title: 'Introducing Animaginary: High performance web animations',
      date: 'September 2, 2022',
      description: 'When you’re building a website for a company as ambitious as Planetaria, you need to make an impression. I wanted people to visit our website and see animations that look more realistic than reality itself.',
    },
    {
      slug: 'rewriting-the-cosmos-kernel',
      title: 'Rewriting the cosmos kernel in Rust',
      date: 'July 14, 2022',
      description: 'When we released the first version of cosmosOS, we wrote it in C++ to get the most performance out of the hardware. But as the codebase grew, we found ourselves spending more time debugging memory leaks than building new features.',
    },
  ]

  return (
    <>
      <Container className="mt-9">
        <div className="max-w-2xl">
          <div className="h-16 w-16 rounded-full bg-white/90 p-0.5 shadow-lg shadow-zinc-800/5 ring-1 ring-zinc-900/5 backdrop-blur dark:bg-zinc-800/90 dark:ring-white/10">
            <img
              src="https://picsum.photos/seed/avatar/64/64"
              alt=""
              className="h-15 w-15 rounded-full bg-zinc-100 object-cover dark:bg-zinc-800"
              referrerPolicy="no-referrer"
            />
          </div>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-5xl">
            Software designer, full-stack developer, and amateur photographer.
          </h1>
          <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
            I’m Spencer, a software engineer based in New York City. I specialize in building high-performance web applications using modern tech stacks like React, Next.js, and Node.js. When I'm not coding, you can find me exploring the city with my camera.
          </p>
          <div className="mt-6 flex gap-6">
            <SocialLink href="#" icon={Twitter} />
            <SocialLink href="#" icon={Instagram} />
            <SocialLink href="#" icon={Github} />
            <SocialLink href="#" icon={Linkedin} />
          </div>
        </div>
      </Container>

      <Photos />

      <Container className="mt-24 md:mt-28">
        <div className="mx-auto grid max-w-xl grid-cols-1 gap-y-20 lg:max-w-none lg:grid-cols-2">
          <div className="flex flex-col gap-16">
            {articles.map((article) => (
              <Article key={article.slug} article={article} />
            ))}
          </div>
          <div className="space-y-10 lg:pl-16 xl:pl-24">
            <TechStack />
            <Resume />
            <Newsletter />
          </div>
        </div>
      </Container>
    </>
  )
}
