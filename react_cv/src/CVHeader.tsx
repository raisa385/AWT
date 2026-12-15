import profilePath from './assets/placeholder_profile.avif';

export default function CVHeader(){
     return (
        <div className='cv-header'>
            <div>
                <h1>RAISA RASTINAH ANWAR</h1>
                <h2>SECTOR 1, UTTARA, DHAKA 1230</h2>
                <br></br>
                <p>Email: rr.anwar385@gmail.com</p>
                <p>Mobile:+8801797720383</p>
                <p>GitHub: <a href="https://github.com/raisa385" target="_blank">https://github.com/raisa385</a></p>
            </div>
            <img src={profilePath} alt="Profile Image"></img>
        </div >
    );
}