export default function Modules(){

const modules=[
{
title:"Order & Sales Management",
features:[
"Order management",
"Quote generation",
"Proforma invoices",
"Tax invoices",
"Order tracking"
]
},

{
title:"Inventory Management",
features:[
"Product catalog",
"Vendor tracking",
"Stock monitoring",
"Promotions"
]
},

{
title:"CRM",
features:[
"Lead management",
"Customer database",
"Support tickets",
"Visitor tracking"
]
},

{
title:"Accounting",
features:[
"Financial transactions",
"Sales reports",
"Purchase reports",
"Ledger"
]
},

{
title:"HR Management",
features:[
"Staff management",
"Attendance tracking",
"Leave management"
]
},

{
title:"Business Reporting",
features:[
"Sales analytics",
"Inventory reports",
"Operational metrics"
]
}
]

return(

<section className="py-20">

<div className="max-w-6xl mx-auto px-6">

<h2 className="text-3xl font-bold text-center mb-12">
Smart Integrated Solutions for Business Efficiency
</h2>

<div className="grid md:grid-cols-3 gap-8">

{modules.map((m,i)=>(
<div key={i} className="border p-6 rounded-xl">

<h3 className="font-semibold mb-4">
{m.title}
</h3>

<ul className="space-y-2 text-sm">

{m.features.map((f,j)=>(
<li key={j}>✔ {f}</li>
))}

</ul>

</div>
))}

</div>

</div>

</section>

)

}
