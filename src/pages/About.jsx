export default function About() {
  return (
    <div className="min-h-[60vh] bg-white text-gray-900 px-6 py-12 md:px-12">
      <h1 className="text-3xl font-bold mb-6 text-center">About Navryt</h1>

      <section className="max-w-3xl mx-auto mb-10">
        <h2 className="text-2xl font-semibold mb-3 text-gray-900">Navryt is built on two principles</h2>

        <ul className="mt-4 space-y-2 text-gray-700 list-disc list-inside">
          <li>
            <a href="#you-mindset" className="text-blue-700 hover:underline font-medium">
              The "You" Mindset
            </a>{" "}
            — your uniqueness is your edge.
          </li>
          <li>
            <a href="#trust-process" className="text-blue-700 hover:underline font-medium">
              Trust the Process
            </a>{" "}
            — consistent effort beats shortcuts.
          </li>
        </ul>

        <p className="text-lg leading-relaxed text-gray-700 mt-4">
          These principles guide your career journey. They help you craft answers that are unmistakably
          <span className="font-semibold"> yours</span>, and move forward with steady confidence.
        </p>
      </section>

      <div className="space-y-10 max-w-3xl mx-auto">
        <section id="you-mindset" className="transition-opacity duration-700 ease-out">
          <h2 className="text-2xl font-semibold mb-4 text-blue-700">1. The "You" Mindset</h2>
          <p className="text-lg leading-relaxed">
            “You” in the truest sense means there is only one you in the entire universe. Your life experiences 
            are unique—and that is your greatest advantage. An interview is simply a conversation about those 
            experiences. That’s why Navryt helps you shape answers drawn from your own story, both personal and 
            professional. This not only sets you apart from other candidates—it gives you the confidence to own 
            the conversation and shine.
          </p>
        </section>

        <section id="trust-process" className="transition-opacity duration-700 ease-out">
          <h2 className="text-2xl font-semibold mb-4 text-blue-700">2. Trust the Process</h2>
          <p className="text-lg leading-relaxed">
            Navryt is a system designed to take the guesswork out of career prep. At first, the process may feel 
            like a lot of work—it’s natural to want quick fixes. But shortcuts rarely lead to lasting success. 
            What works is steady, consistent effort. Navryt lays out a step-by-step framework to guide your 
            journey. This isn’t something to rush through—it’s a system to work with, reflect on, and build into 
            your approach. Trust the process, put in the effort, and progress will follow.
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-500 mt-3">
            <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Consistency compounds — one step at a time.
          </div>
        </section>

        <div className="text-center pt-4">
          <a href="/" className="px-8 py-3 text-lg rounded-2xl shadow bg-blue-600 text-white hover:bg-blue-700">
            Start Your Journey
          </a>
        </div>
      </div>
    </div>
  )
}
