export default function Home() {
  return (
    <div className="min-h-[60vh] bg-white flex flex-col items-center justify-center px-6 py-10">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Navryt</h1>
        <p className="text-lg text-gray-600">Your First Yes – The Immigrant’s Interview Success Path</p>
      </div>

      <div className="max-w-3xl text-center mb-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
          Land Your First Job with Confidence
        </h2>
        <p className="text-base sm:text-lg text-gray-600 mb-6">
          Step-by-step modules plus an AI mentor to help you master resumes, ace interviews, and
          get that first ‘Yes’ in your new country.
        </p>
        <a href="https://staging.navryt.com/login" className="px-8 py-3 text-lg rounded-2xl shadow bg-blue-600 text-white hover:bg-blue-700">Get Access</a>
      </div>

      <div className="w-full max-w-4xl shadow-2xl mb-12 rounded-xl overflow-hidden border bg-white">
        <div className="bg-gray-200 flex items-center space-x-2 px-4 py-2">
          <span className="w-3 h-3 bg-red-400 rounded-full" />
          <span className="w-3 h-3 bg-yellow-400 rounded-full" />
          <span className="w-3 h-3 bg-green-400 rounded-full" />
        </div>

        <div className="bg-white p-8">
          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-1">Progress: 2 of 4 steps completed</p>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="h-3 rounded-full w-1/2 bg-blue-600 transition-all" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {[
              { step: 'Step 1', title: 'Polish Your Resume', status: 'Completed', filled: true },
              { step: 'Step 2', title: 'Master Common Questions', status: 'Completed', filled: true },
              { step: 'Step 3', title: 'Tell Your Story', status: 'Start', filled: false },
              { step: 'Step 4', title: 'Practice Behavioural Answers', status: 'Start', filled: false },
            ].map((m, i) => (
              <div key={i} className="border rounded-lg p-4">
                <h4 className="text-sm font-bold text-gray-800">{m.step}</h4>
                <p className="text-xs text-gray-600 mb-2">{m.title}</p>
                <div className={(m.filled ? 'bg-blue-600 text-white ' : 'border text-gray-700 ') + 'text-xs py-1 px-3 rounded inline-block'}>
                  {m.status}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t pt-4">
            <h4 className="text-sm font-semibold text-gray-800 mb-2">Ask the AI Mentor</h4>
            <div className="bg-gray-100 border rounded p-3 text-gray-600 text-sm italic">
              “How do I explain my gap year in interviews?”
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-2xl text-center">
        <p className="text-gray-700 text-base mb-6">
          Trusted by job seekers and professionals who turned their first interviews into job offers.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="shadow p-4 text-sm text-left rounded-lg border">
            <p className="font-semibold">“Navryt gave me the structure I needed. I landed my first Canadian role in 6 weeks.”</p>
            <p className="text-gray-500 mt-2">– Amandeep, Toronto</p>
          </div>
          <div className="shadow p-4 text-sm text-left rounded-lg border">
            <p className="font-semibold">“The AI mentor answered my exact questions. Better than just a book.”</p>
            <p className="text-gray-500 mt-2">– Maria, Vancouver</p>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center">
        <a href="https://staging.navryt.com/login" className="px-8 py-3 text-lg rounded-2xl shadow bg-blue-600 text-white hover:bg-blue-700">Unlock the Guide</a>
      </div>
    </div>
  )
}
