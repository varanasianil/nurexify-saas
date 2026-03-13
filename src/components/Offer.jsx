export default function Offer(){

const items=[
"E-commerce Solutions",
"Asset Management",
"CMS",
"HR Management",
"POS",
"Accounting",
"Admin Panel",
"CRM"
]

return(

<section className="py-20 bg-gray-50">

<div className="max-w-6xl mx-auto px-6">

<h2 className="text-3xl font-bold text-center mb-10">
Simplify, Transform and Grow with Nurexify
</h2>

<div className="grid md:grid-cols-4 gap-6">

{items.map((i,index)=>(
<div key={index} className="bg-white p-6 rounded-xl shadow text-center">
{i}
</div>
))}

</div>

</div>

</section>

)

}
