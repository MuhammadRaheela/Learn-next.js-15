// const users = [
//   {
//     name: "Muhammad.Raheel",
//     id: "1",
//   },
//   {
//     name: "Muhammad.Saif",
//     id: "2",
//   },
//   {
//     name: "Muhammad.Asad",
//     id: "3",
//   },
//   {
//     name: "Muhammad.Sai;",
//     id: "4",
//   },
// ];

// export default function handler(req, res) {
//   console.log(req.method == "GET");
//   if (req.method == "GET") {
//     return res.status(200).json({ message: "Hello", users: users });

//   }
//   if(req.method=="POST"){
//   res.status(200).json({ message: "NO END POINT DEFINE"});


    
//   }

// }


// const user = [
//   {
//     name:"Raheel"
//   }
// ]


// export default function handler(req, res) {
//   if(req.method == "GET"){
//     return res.status(200).json({ message: "MAI",user:user });
//   }
//    if(req.method == "POST"){
//       res.status(200).json({ message: "NO END POINT DEFINE"});
    
//    }
//   }





// export default function handler(req,res){
//   if(req.method=="GET"){
//    return res.status(200).json({ message:"Raheel"})
//   }if(req.method=="POST"){
//     res.status(400).json({error:"NOT FOUND DATA"})
//   }
// }


// const user = [
//     {
//         name:"Muhammad Raheel",
//         id:"Nemmmmm"

//     }
// ]


// export default function handler(req,res){
//     if(req.method=="GET"){
//         res.status(200).json({
//             user,
//             message:"Hello"
//         })
//     }if(req.method=="POST"){
//         res.status(400).json({
//             message:"error"
//         })
//     }
// }





import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Head>
        <title>Luxury Hotel</title>
        <meta name="description" content="A world-class hotel experience" />
      </Head>
      
      <header className="relative w-full h-screen bg-cover bg-center bg-[url('/hero.jpg')] flex items-center justify-center text-white">
        <div className="text-center">
          <h1 className="text-5xl font-bold">Welcome to Our Luxury Hotel</h1>
          <p className="mt-4 text-lg">Experience the finest hospitality & dining.</p>
          <Link href="/reservation" className="mt-6 inline-block bg-white text-black px-6 py-3 rounded-md text-lg font-semibold">Book a Reservation</Link>
        </div>
      </header>
      
      <section className="py-16 px-6 text-center">
        <h2 className="text-4xl font-bold">About Us</h2>
        <p className="mt-4 text-lg max-w-2xl mx-auto">We offer an unforgettable hotel experience with luxurious rooms and a top-tier restaurant.</p>
      </section>
      
      <section className="bg-gray-100 py-16 px-6 text-center">
        <h2 className="text-4xl font-bold">Our Menu</h2>
        <p className="mt-4 text-lg max-w-2xl mx-auto">Discover our world-class cuisine, crafted by expert chefs.</p>
      </section>
      
      <section className="py-16 px-6 text-center">
        <h2 className="text-4xl font-bold">Contact Us</h2>
        <p className="mt-4 text-lg">Visit us or call us for reservations.</p>
        <p className="mt-2">123 Luxury Street, New York, NY</p>
        <p className="mt-2">Phone: (123) 456-7890</p>
      </section>
    </>
  );
}
