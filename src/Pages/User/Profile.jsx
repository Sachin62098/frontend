import Navbar from './Navbar'
import Layout from '../../Components/Layout/Layout'


const Profile = () => {

    return (
        <Layout>
            <section className=' py-10'>
                <div className='w-full min-h-[60vh] bg-white shadow rounded'>
                    <Navbar />
                </div>
            </section>
        </Layout>
    )
}

export default Profile