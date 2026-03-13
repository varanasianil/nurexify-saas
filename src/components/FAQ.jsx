export default function FAQ(){

const faqs=[
"What is Nurexify?",
"How does it help businesses?",
"Is the platform secure?",
"Can modules be customized?"
]

return(

<section className="py-20 bg-gray-50">

<div className="max-w-4xl mx-auto px-6">

<h2 className="text-3xl font-bold text-center mb-10">
Frequently Asked Questions
</h2>

{faqs.map((q,i)=>(
<div key={i} className="border p-4 mb-4 rounded">
{q}
</div>
))}

</div>

</section>

)

}
