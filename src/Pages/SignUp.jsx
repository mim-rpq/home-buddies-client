import React, { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import Spinner from '../Components/Spinner';
import { toast } from 'react-toastify';


const SignUp = () => {
    const { createUser, setUser, userLoading, signUpWithGoogle, updateUserProfile } = use(AuthContext);
    const [showPassword, setShowPassword] = useState(false)
    const [passwordInput, setPasswordInput] = useState('')
    const navigate = useNavigate();
    const handleRegister = (e) => {
        e.preventDefault();

        const form = e.target;
        const name = form.name.value;
        const photoURL = form.photoUrl.value;
        const email = form.email.value;
        const password = form.password.value;

        // console.log(name, email, photoURL, password);

        const emailRegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegExp.test(email)) {
            toast.error('Please enter a valid email address.');
            return;
        }
        if (password.length < 8) {
            toast.error('Password must be at least 8 characters long.');
            return;
        }

        if (!/[a-z]/.test(password)) {
            toast.error('Password must include at least one lowercase letter.');
            return;
        }

        if (!/[A-Z]/.test(password)) {
            toast.error('Password must include at least one uppercase letter.');
            return;
        }

        if (!/[0-9]/.test(password)) {
            toast.error('Password must include at least one number.');
            return;
        }

        createUser(email, password)
            .then((result) => {
                const user = result.user

                updateUserProfile({ displayName: name, photoURL: photoURL })
                    .then(() => {
                        setUser({ ...user, displayName: name, photoURL: photoURL })
                        toast.success('User created successfully')
                        navigate('/');
                    })

            })

            .catch((error) => {
                const errorMessage = error.message;
                alert(errorMessage)
            })

    }

    const handleGoogleSignIn = () => {
        signUpWithGoogle()
            .then((result) => {
                const user = result.user
                setUser(user)
                toast.success('User created successfully')
                navigate('/')
            })

            .catch((error) => {
                const errorMessage = error.message;
                alert(errorMessage)
            })
    }

    if (userLoading) return <Spinner />;
    return (
        <>
            <div className='flex justify-center my-16 px-4   min-h-screen items-center'>
                <div className=" bg-opacity-10 backdrop-blur-md border border-white border-opacity-30 rounded-lg  p-2 w-full max-w-md shadow-2xl ">

                    <h2 className='md:text-3xl font-bold text-center py-3 text-white'>Register now!</h2>
                    <form onSubmit={handleRegister} className="card-body">
                        <fieldset className="fieldset">

                            {/* name  */}
                            <label className="label  text-white text-md">Name</label>
                            <input name='name' type="text" className="border text-md text-white focus:outline-none border-white w-full py-4 rounded-md placeholder-base-300 px-3" placeholder="Name" required />
                            {/* photo url  */}
                            <label className="label mt-2  text-white text-md">Photo URL</label>
                            <input name='photoUrl' type="text" className="border text-md text-white focus:outline-none border-white w-full py-4 rounded-md placeholder-base-300 px-3" placeholder="Photo URL" required />
                            {/* email  */}
                            <label className="label mt-2 text-white text-md">Email</label>
                            <input name='email' type="email" className="border text-md text-white focus:outline-none border-white w-full py-4 rounded-md placeholder-base-300 px-3" placeholder="Email" required />
                            {/* password */}
                            <label className="label mt-2 text-white text-md">Password</label>
                            <div className='relative'>
                                <input name='password'
                                    onChange={(e) => setPasswordInput(e.target.value)}
                                    type={showPassword ? 'text' : 'password'} className="border text-md text-white focus:outline-none border-white w-full py-4 rounded-md placeholder-base-300 px-3" placeholder="Password" />
                                {
                                    passwordInput.length > 0 && <button
                                        type='button' onClick={() => { setShowPassword(!showPassword) }}
                                        className='absolute top-1/3 right-6'>{showPassword ?
                                            <FaEyeSlash color='white' size={15} /> :
                                            <FaEye color='white' size={15}></FaEye>}</button>
                                }
                            </div>

                            <button type='submit' className="btn  mt-4 bg-primary outline-0 text-white">Register</button>

                            <button onClick={handleGoogleSignIn} className="btn mt-2 bg-white text-black border-[#e5e5e5]">
                                <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                                Login with Google
                            </button>
                            <p className=' text-white font-semibold text-center mt-3'>Already have an account? Please <Link to='/auth/login' className='text-secondary underline'>Login</Link></p>


                        </fieldset>
                    </form >
                </div>
            </div>

        </>
    );
};

export default SignUp;