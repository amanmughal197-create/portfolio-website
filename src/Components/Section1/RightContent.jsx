import Card from "./Card"

const RightContent = () => {

  const cardData = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=687&auto=format&fit=crop",
      title: "Creative design ideas for modern brands.",
      buttonText: "Satisfied",
    },

    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=687&auto=format&fit=crop",
      title: "Building strong user experience with UI design.",
      buttonText: "Amazing",
    },

    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=687&auto=format&fit=crop",
      title: "Photography helps capture beautiful memories.",
      buttonText: "Awesome",
    },

    {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=687&auto=format&fit=crop",
      title: "Modern fashion trends for young generation.",
      buttonText: "Stylish",
    },

    {
      id: 5,
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=687&auto=format&fit=crop",
      title: "Technology changing the future of creativity.",
      buttonText: "Future",
    },

    {
      id: 6,
      image:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=687&auto=format&fit=crop",
      title: "Travel and explore the beauty of the world.",
      buttonText: "Travel",
    },
  ];


  return (
    <div className='p-5 mr-5 overflow-x-auto  max-w-[875px] h-120 mb-60 flex items-center'>
       <div className='flex gap-4 p-5 '>

        {
          cardData.map((elem,idx) => (
            <Card

            key={idx}
            id={elem.id}
            image={elem.image}
            title={elem.title}
            button={elem.buttonText}
            
            
            
            
            />
          ))
        }

      </div>

    </div>
  )
}

export default RightContent