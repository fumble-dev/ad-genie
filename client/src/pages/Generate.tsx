import { useState } from "react"
import Title from "../components/Title"
import UploadZone from "../components/UploadZone"

const Generate = () => {

    const [name, setName] = useState('')
    const [productName, setProductName] = useState('')
    const [productDescription, setProductDescription] = useState('')
    const [aspectRatio, setAspectRatio] = useState('')
    const [productImage, setProductImage] = useState(null)
    
  return (
    <div className="min-h-screen text-white p-6 md:p-12 mt-28">
      <form className="max-w-4xl mx-auto mb-40">
        <Title 
            heading="Create In-Context Image" 
            description="Upload your model and product images to generate stunning UGC, short-form videos and social media posts" 
        />
        <div className="flex gap-20 max-sm:flex-col items-start justify-between">
            {/* left */}
            <div className="flex flex-col w-full sm:max-w-60 gap-8 mt-8 mb-12">
                <UploadZone label="Product Image" file={productImage} onClear={} onChange={}/>
            </div>
            {/* right */}
            <div className="">
                <p>right col</p>
            </div>

        </div>
      </form>
    </div>
  )
}

export default Generate
