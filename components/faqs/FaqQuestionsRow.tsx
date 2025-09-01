import React from 'react'

type Props = {
  questionID: number;
  question: string;
  answer: string;
}

const FaqQuestionsRow = ({ questionID, question, answer }: Props) => {
  return (
    <ul className='mt-10 lg:mt-4 font-primary font-normal text-faqSubInfoSize text-faqSubInfoColor'>
      <li>Q{questionID}: {question}</li>
      <li className='flex gap-1'>A: <span className='w-fit'>{answer}</span></li>
    </ul>
  )
}

export default FaqQuestionsRow