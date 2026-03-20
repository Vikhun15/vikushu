export default function AboutBody() {
  return (
    <section id="about" className="min-h-screen py-20 border-t border-zinc-200 dark:border-zinc-800">
        <h2 className="text-3xl font-bold">About Me</h2>
        <div className="flex gap-4 mt-4 text-zinc-600 dark:text-zinc-400">
            <p>
                My name is Viktor Ónodi-Kiss. I'm a programmer from Hungary with a passion for studying and teaching programming. I have varying amount of experience in various programming languages and frameworks, which you can read about more below and in the Projects section. I enjoy learning about new technologies, which I can use to further my skills. I have various hobbies and interests, such as photography, TV cameras (and equipment), embroidery, gaming, and more.
            </p>
            <img src="/vikus.jpg" alt="Sexy picture of me (404)" className="mt-4 rounded-lg shadow-lg w-48 h-48 object-cover mx-auto"></img>
        </div>
        <h1 className="text-2xl font-bold mt-10 border-b border-red-300 dark:border-red-700 text-red-300 dark:text-red-700">PLACEHOLDER</h1>
        {/*
        <div id="skills-section" className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            <div id="skills">
                <h3 className="text-2xl font-bold mb-4">Skills</h3>
                <ul className="list-disc list-inside">
                    <li>Programming languages: JavaScript, TypeScript, Python, Java, C#, C++</li>
                    <li>Frameworks and libraries: React, Next.js, Node.js, Express, Django</li>
                    <li>Databases: MongoDB, MySQL, PostgreSQL</li>
                    <li>Version control: Git</li>
                    <li>Other tools: Docker, AWS, Linux</li>
                </ul>
            </div>
            <div id="experience">
                <h3 className="text-2xl font-bold mb-4">Experience</h3>
                <ul className="list-disc list-inside">
                    <li>Software Developer at XYZ Company (2020 - Present)</li>
                    <li>Intern at ABC Corporation (2019 - 2020)</li>
                    <li>Freelance Web Developer (2018 - 2019)</li>
                </ul>
            </div>
            <div id="education">
                <h3 className="text-2xl font-bold mb-4">Education</h3>
                <ul className="list-disc list-inside">
                    <li>Bachelor of Science in Computer Science, University of Technology (2016 - 2020)</li>
                    <li>High School Diploma, Science High School (2012 - 2016)</li>
                </ul>
            </div>
        </div>
        */}
        <h3 className="text-2xl font-bold mb-4 mt-10">Hobbies</h3>
        <div id="hobbies" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            <a id="photography" href="https://spot.sch.bme.hu/photographers/onodi-kiss-viktor/" className="bg-zinc-100 dark:bg-zinc-800 w-48 h-48 p-4 rounded-lg text-center flex items-center justify-center hobbyBlock hover:transition-transform hover:scale-110">SPOT</a>
            <a id="cameraman" href="https://bsstudio.hu/user/vonodikiss" className="bg-zinc-100 dark:bg-zinc-800 w-48 h-48 p-4 rounded-lg text-center flex items-center justify-center hobbyBlock hover:transition-transform hover:scale-110">Budavári Schönherz Stúdió</a>
            <a id="social-life" href="https://pek.sch.bme.hu/profiles/vonodi" className="bg-zinc-100 dark:bg-zinc-800 w-48 h-48 p-4 rounded-lg text-center flex items-center justify-center hobbyBlock hover:transition-transform hover:scale-110">Profil és Körök</a>
            <a id="github" href="https://github.com/Vikhun15" className="bg-zinc-100 dark:bg-zinc-800 w-48 h-48 p-4 rounded-lg text-center flex items-center justify-center hobbyBlock hover:transition-transform hover:scale-110">GitHub</a>
        </div>
    </section>
  );
}