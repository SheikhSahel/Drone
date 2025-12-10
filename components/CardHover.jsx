const CardHover = ({ title, learnMoreUrl, purchaseUrl }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-[#000000b6] absolute top-0 left-[-100%] duration-500 ease-in-out group-hover:left-[0%] backdrop-blur-sm">
      <h3 className="text-xl sm:text-2xl text-white capitalize mb-2 px-4 text-center">{title}</h3>
      <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-3 px-4 mt-5">
        <button 
          onClick={() => window.open(learnMoreUrl, '_blank')}
          style={{ cursor: 'pointer' }} 
          className="bg-white text-black px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium rounded transition-all duration-300 hover:bg-[#db7858] hover:text-white hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-white w-full sm:w-auto select-none"
        >
          Learn More
        </button>
        <button 
          onClick={() => window.open(purchaseUrl, '_blank')}
          style={{ cursor: 'pointer' }} 
          className="text-white px-4 sm:px-5 py-2 border-2 border-white text-xs sm:text-sm font-medium rounded transition-all duration-300 hover:bg-white hover:text-black hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-white w-full sm:w-auto select-none"
        >
          Purchase Now
        </button>
      </div>
    </div>
  );
};
export default CardHover;
