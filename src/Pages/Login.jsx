import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { toast } from 'react-toastify';
import Spinner from '../Components/Spinner';


const Login = () => {

    const { signIn, setUser, signUpWithGoogle, userLoading } = use(AuthContext)
    const [showPassword, setShowPassword] = useState(false)
    const [passwordInput, setPasswordInput] = useState('')
    const [emailInput, setEmailInput] = useState('');
    const navigate = useNavigate();
    const location = useLocation()


    const handleLogin = (e) => {
        e.preventDefault()

        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;


        if (!email || !password) {
            toast.error('Please fill in both email and password');
            return
        }


        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            toast.error("Please enter a valid email address.")
            return;
        }

        if (password.length < 6) {
            toast.error("Password must be at least 6 characters.")
            return;
        }





        signIn(email, password)
            .then((result) => {
                const user = result.user
                setUser(user);
                toast.success('Login successful!')
                navigate(`${location.state ? location.state : '/'}`);

            })

            .catch((error) => {
                const code = error.code;
                // console.log(code);

                if (code === 'auth/invalid-credential') {
                    toast.error('Invalid email or password. Please try again.');
                } else if (code === 'auth/user-not-found') {
                    toast.error('No account found with this email address.');
                } else if (code === 'auth/wrong-password') {
                    toast.error('Incorrect password.');
                } else if (code === 'auth/invalid-email') {
                    toast.error('Invalid email format.');
                } else if (code === 'auth/too-many-requests') {
                    toast.error('Too many attempts. Try again later.');
                } else {
                    toast.error('Something went wrong. Try again later.');
                }
            })


    }

    const handleSignUpWithGoogle = () => {
        signUpWithGoogle()
            .then((result) => {
                const user = result.user
                setUser(user)
                toast.success('Login successful!')
                navigate(`${location.state ? location.state : '/'}`);

            })

            .catch((error) => {
                const errorMessage = error.message;
                console.log(errorMessage);
            })
    }



    if (userLoading) return <Spinner />;
    return (
        <>
            <div className='flex justify-center min-h-screen my-12 md:my-20 lg:my-0 items-center'>
                <div className=" bg-opacity-10 backdrop-blur-md border border-white border-opacity-30 rounded-lg  p-2 w-full max-w-sm shadow-2xl ">

                    <h2 className='text-3xl font-bold text-center py-5 text-white'>Login your account</h2>
                    <form onSubmit={handleLogin} className="card-body">
                        <fieldset className="fieldset">
                            {/* email  */}
                            <label className="label text-white text-md">Email</label>
                            <input
                                name='email'
                                type="email"
                                className="border text-md text-white focus:outline-none  border-white py-4 rounded-md placeholder-base-300 px-3"
                                placeholder="Email "
                                value={emailInput}
                                onChange={(e) => setEmailInput(e.target.value)}
                            />

                            {/* password  */}
                            <div className='relative'>
                                <label className="label text-white text-md mt-2 ">Password</label>
                                <input name='password' onChange={(e) => setPasswordInput(e.target.value)} type={showPassword ? 'text' : 'password'} className="border text-md text-white focus:outline-none border-white w-full py-4 rounded-md placeholder-base-300 px-3" placeholder="Password" />
                                {passwordInput.length > 0 &&
                                    <button type='button'
                                        onClick={() => { setShowPassword(!showPassword) }}
                                        className='absolute top-1/2 right-6'>{showPassword ?
                                            <FaEyeSlash size={15} color='white' /> :
                                            <FaEye size={15} color='white'></FaEye>}

                                    </button>
                                }
                            </div>

                            <div className='mt-1'><a className="link link-hover text-secondary underline underline-offset-1  ">Forgot password?</a></div>
                            <button type='submit' className="btn  mt-4 bg-primary outline-0 text-white">Login</button>
                            <button type='button' onClick={handleSignUpWithGoogle} className="btn mt-1 bg-white text-black border-[#e5e5e5]">
                                <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                                Login with Google
                            </button>
                            <p className='font-semibold text-center mt-3 text-white'>Don't have an account? Please <Link to='/auth/register' className='text-secondary underline'>Register</Link></p>
                        </fieldset>
                    </form>
                </div>

            </div>

        </>
    );
};

export default Login;