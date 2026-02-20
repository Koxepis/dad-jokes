import { useQuery } from '@tanstack/react-query'
import { Spinner } from '../components/animations/Spinner'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { fetchDadJoke } from '../lib/api'

function JokeDisplay() {
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ['joke'],
    queryFn: fetchDadJoke,
  })

  const handleGenerateJoke = () => {
    void refetch()
  }

  const isDataLoading = isLoading || isFetching

  return (
    <div className="w-full max-w-2xl space-y-8">
      <Card className="text-center hover:translate-y-1">
        <h1 className="text-5xl font-black font-sans mb-6 tracking-tight">Dad Jokes</h1>
        <p className="text-xl text-neo-muted/60 dark:text-white/80 mb-8">
          The Silliest Jokes on the Internet
        </p>
      </Card>

      <Card className="min-h-52 flex flex-col justify-center items-center">
        <blockquote className="text-2xl font-bold text-center mb-4 italic leading-relaxed min-h-[6rem] flex items-center justify-center">
          {isDataLoading ? <Spinner size="lg" /> : <span>"{data?.joke}"</span>}
        </blockquote>
        <p className="text-sm text-neo-muted/60 dark:text-white/80">— A Dad, Somewhere</p>
      </Card>

      <div className="flex justify-center">
        <Button
          onClick={handleGenerateJoke}
          variant="primary"
          size="lg"
          className="w-full sm:w-auto"
        >
          More Jokes, Please! 😄
        </Button>
      </div>
    </div>
  )
}

export default function Index() {
  return <JokeDisplay />
}
