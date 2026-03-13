export default function Hero() {

return (

<section className="bg-gradient-to-r from-blue-600 to-purple-600 
text-white py-20">

<div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center 
px-6">

<div>

<h1 className="text-4xl font-bold mb-6">
All-in-One Business Management Platform
</h1>

<p className="mb-6">
Nurexify helps small and mid-size businesses manage
orders, customers, inventory, finance and teams through
a unified cloud platform.
</p>

<div className="flex gap-4">

<button className="bg-white text-blue-600 px-6 py-3 rounded-lg">
Start Free Trial
</button>

<button className="border px-6 py-3 rounded-lg">
Request Demo
</button>

</div>

</div>

<img src="/images/dashboard.png" className="rounded-xl shadow-xl"/>

</div>

</section>

)

}
