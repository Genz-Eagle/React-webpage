import LeftContent from './leftContent'
import RightContent from './rightContent'


function pageContent(){

    return (
        <>
        <div className='px-18 py-5 flex h-full'>
            <LeftContent/>
            <RightContent/>
        </div>
        
        </>
    )
}

export default pageContent;