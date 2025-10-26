import parse from 'html-react-parser'

type Props = {
  howToOrderInfo : any;
}

const HowToOrderBottom = ({howToOrderInfo}: Props) => {
  return (
    <section className='pb-20'>
      <div className='px-6 lg:px-60'>
      {/* <div className='lg:w-[600px] md:ml-[300px]'> */}
        {parse(howToOrderInfo)}
      </div>
    </section>
  )
}

export default HowToOrderBottom;
