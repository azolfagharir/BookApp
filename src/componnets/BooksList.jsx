import React, { useState }  from 'react'

export default function BooksList({Title, Writter, Language, Pages, Image, favtitle, setFavTitle}) {
  const [isFav, setIsFav] = useState(false);
  const clickHandle = () => {
    setIsFav(!isFav);  
    if (!isFav) {  
      setFavTitle((prevFavs) => [...prevFavs, { Title,Image }]);  
    } else { 
 setFavTitle((prevFavs) => prevFavs.filter((item) => item.Title !== Title));    }
  };
  return (
  <div className="bg-[#3c3d3c] rounded-2xl mb-4 p-4">
    <div className="flex items-center justify-between">
      <div className="flex items-start gap-4">
        <img
          src={Image}
          alt={Title}
          className="h-20 w-auto rounded-md object-cover"
        />
        <div className="flex flex-col gap-1">
          <h2 className="text-white text-lg font-semibold mt-1">
            {Title}
          </h2>
          <h3 className="text-gray-300 text-sm">
            {Writter}
          </h3>
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <span>{Language}</span>
            <span>{Pages} pages</span>
          </div>
        </div>
      </div>
      <div onClick={clickHandle}  className="text-red-500 text-2xl cursor-pointer select-none">
          {isFav ? "❤️" : "🩶"}
      </div>
    </div>
</div>
  )
}
