
const Video = () => {

    return (
        <section >
        <div
            style={{
            marginTop: '-35px',
            justifyContent: 'center',
            alignItems: 'center',
            }}
        >
        <video width="100%" height="auto" autoPlay loop muted style={{ objectFit: 'cover' }}>
            <source src={`/homePageVideo/home.mp4`} type="video/mp4" />
        </video>
        </div>
        
        </section>
    )
}

export default Video;
