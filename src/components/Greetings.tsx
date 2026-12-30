import '@fontsource/noto-sans-ol-chiki/500.css'

/* "Hello" in the seven languages of the sentiment project. */
const words = [
  ['ನಮಸ್ಕಾರ', 'Tulu', 'tcy'], ['নমস্কাৰ', 'Assamese', 'as'], ['नमस्कार', 'Konkani', 'kok'], ['ᱡᱚᱦᱟᱨ', 'Santali', 'sat'],
  ['खुलुमबाय', 'Bodo', 'brx'], ['प्रणाम', 'Bhojpuri', 'bho'], ['नमस्ते', 'Dogri', 'doi'],
]

export default function Greetings() {
  return (
    <div className="marquee overflow-hidden bg-[#563c5c] py-5 text-[#f7f2f7]" role="group" aria-label="Hello, in the seven languages of my sentiment research">
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
            {words.map(([word, language, code]) => (
              <li key={language} className="flex items-baseline gap-3 whitespace-nowrap px-6">
                <span lang={code} className="text-3xl" style={{ fontFamily: "'Noto Sans Ol Chiki', system-ui, sans-serif" }}>{word}</span>
                <span className="font-serif text-lg italic text-[#d8bfd8]">{language}</span>
                <span aria-hidden="true" className="ml-8 size-2 rotate-45 self-center bg-[#d8bfd8]" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
