export default function About() {
  return (
    <div className="min-h-[60vh] bg-white text-gray-900 px-6 py-12 md:px-12">
      <h1 className="text-3xl font-bold mb-6 text-center">About Navryt</h1>

      <section className="max-w-3xl mx-auto mb-10">
        <h2 className="text-2xl font-semibold mb-3 text-gray-900">Navryt is built on two key cornerstones</h2>
        <p className="text-lg leading-relaxed text-gray-700">
          These principles make the difference in your career journey: they help you craft answers that are
          authentically <span className="font-semibold">yours</span>, and make steady progress by
          <span className="font-semibold"> trusting the process</span>.
        </p>
        <ul className="mt-4 space-y-2 text-gray-700 list-disc list-inside">
          <li><a href="#you-mindset" className="text-blue-700 hover:underline font-medium">The "You" Mindset</a> — your uniqueness is your advantage.</li>
          <li><a href="#trust-process" className="text-blue-700 hover:underline font-medium">Trust the Process</a> — consistent effort beats shortcuts.</li>
        </ul>
      </section>

      <div className="space-y-10 max-w-3xl mx-auto">
        <section id="you-mindset" className="transition-opacity duration-700 ease-out">
          <h2 className="text-2xl font-semibold mb-4 text-blue-700">1. The 'You' Mindset</h2>
          <p className="text-lg leading-relaxed">
            ‘The You’ in literal sense conveys the meaning that you are unique, only one in the whole universe.
            Since you are unique your experiences in life are unique too. A job interview is nothing but talking about
            your personal experiences. Therefore, we will craft the answers based on your own personal and professional
            experiences. This is what sets you apart from other candidates and will be prelude to your success. But most
            importantly will give you confidence to face the interview.
          </p>
        </section>

        <section id="trust-process" className="transition-opacity duration-700 ease-out">
          <h2 className="text-2xl font-semibold mb-4 text-blue-700">2. Trust the Process</h2>
          <p className="text-lg leading-relaxed">
            The process laid down in this book initially may seem too much work. Many times, we look to get easy answers
            to our problems but in the end, you will only succeed if you have put the consistent effort. This book has
            laid down step by step process to embark on your career journey. You would need to trust the process and put
            efforts accordingly. If you feel super excited and want to finish this book in one sitting this book is not
            for you. Treat this book as a workbook that will be your partner in your job search.
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-500 mt-3">
            <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Consistency compounds — one step at a time.
          </div>
        </section>

        <div className="text-center pt-4">
          <a href="/" className="px-8 py-3 text-lg rounded-2xl shadow bg-blue-600 text-white hover:bg-blue-700">Start Your Journey</a>
        </div>
      </div>
    </div>
  )
}
