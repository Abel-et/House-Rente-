import{useState} from 'react'
import AuthLayout from "../../components/AuthLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { FaUser } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaLock } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import GoogleButton from "../../components/ui/GoogleButton";



export default function Register() {
  const navigate = useNavigate()
  const [formData , setformData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    emergency: "",
     agreeToTerms: false,
  })

  // track changes 
  const handleChange = (e)=>{
    const {name, value , type, checked} = e.target;

    setformData((prev)=>({
      ...prev, 
      [name] : type === 'checkbox' ? checked : value
    }))
  }

  // triggered when the user clicks the create Accout 
  const handleCreateAccount = async(e)=>{
    e.preventDefault()
    if(!formData.agreeToTerms){return}
    console.log('Submitting registeration: ',formData)

    // send to backend data 
    try{
      const response = await fetch('http://localhost:3000/api/register',{
        method:'POST',
        headers:{
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })
      const result = await response.json()
      console.log('Server response: ', result)

      if(response.ok){
        alert('Registeration Successfully')
        navigate('/verify',{replace:true})
      }else{
        alert(response.message || 'Something went wrong')
      }
    }catch(error){
      console.error('Connection error : ',error)
    }
  }

  return (
    <AuthLayout>
      <h1 className="text-3xl font-bold">Create Account</h1>

      <p className="text-gray-500 mb-8">
        Register to access your tenant portal.
      </p>

      {/* 5. Added onSubmit listener directly onto the form element */}
      <form className="space-y-5" onSubmit={handleCreateAccount}>
        {/* Pass down the value and the onChange handler into custom UI inputs */}
        <Input
          label="Full Name"
          placeholder="John Doe"
          name="name"
          value={formData.name}
          onChange={handleChange}
          icon={<FaUser className="text-gray-400" />}
          required
        />

        <Input
          label="Phone Number"
          placeholder="+251 91 123 4567"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <Input
          label="Email"
          type="email"
          name="email"
          placeholder="john@gmail.com"
          value={formData.email}
          onChange={handleChange}
          icon={<MdEmail className="text-gray-400" />}
          required
        />

        <Input
          label="Password"
          type="password"
          name="password"
          placeholder="********"
          value={formData.password}
          onChange={handleChange}
          icon={<FaLock className="text-gray-400" />}
          required
        />

        <Input
          label="Emergency Phone"
          placeholder="+251..."
          name="emergency"
          value={formData.emergency}
          onChange={handleChange}
        />

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            name="agreeToTerms"
            checked={formData.agreeToTerms}
            onChange={handleChange}
          />
          <p className="text-sm">I agree to the Terms and Privacy Policy</p>
        </div>

        {/* Since Button is a child component, verify it has type="submit" natively inside its component file */}
        <Button type="submit">Create Account</Button>
      </form>
      
      <GoogleButton />

      <div className="flex items-center gap-3 my-6">
        <div className="flex-1 h-px bg-gray-300"></div>
        <span className="text-sm text-gray-500">or</span>
        <div className="flex-1 h-px bg-gray-300"></div>
      </div>

      <Link to="/login" className="text-blue-600 hover:underline">
        Already have an account?
      </Link>
    </AuthLayout>
  );
}