import ToysCard from '../../component/ToysCard/ToysCard';

const CategoryToys = ({toysDataPromise}) => {
    const toysData = toysDataPromise;   
    const filteringData= toysData.filter(toys=>toys.toyId<=8);
    
    const data = filteringData;

   
    // console.log(categoryToys);
    return (
        <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5 my-10'>
            {
                data.map(toy=>(
                
                    <ToysCard 
                    key={toy.toyId}
                    toy={toy}/>
                ))
            }
        </div>
    );
};

export default CategoryToys;