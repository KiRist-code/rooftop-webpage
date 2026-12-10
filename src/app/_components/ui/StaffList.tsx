'use server';

import Staff from "@/data/Staff.json";
import Image from "next/image";
import Link from "next/link";

type StaffData = {
    id: number;
    role: string;
    introduce: string;
    profile: string;
    link: string;
}

const staffEntries = Object.entries(Staff) as [string, StaffData][];

const StaffList = async () => {
    return (
        <ul className="ml-[10vw] mt-[32px] mr-[10vw] w-100% grid justify-items-center align-items-start grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-y-10" >
            {staffEntries.map(([name, data]) => (
                <li className="flex flex-row flex-wrap gap-x-8 gap-y-2 w-[8vw] md:w-[8vw] lg:w-[20vw] items-start justify-center"  key={data.id}>
                    <Link href={data.link} target="_blank" rel="noopener noreferrer">
                        <div className="group relative size-30 shrink-0 overflow-hidden">
                            <Image className="object-cover rounded-full group-hover:blur-[1.2px] duration-200" src={`/images/profiles/${data.profile}`} alt={name} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" /> 
                            <Image src="/assets/logo/link_icon.svg" alt="Link" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-300 group-hover:opacity-100" width={30} height={30}/>
                        </div>
                    </Link>
                    <div className="flex flex-col gap-y-1">
                        <h3 className="text-lg font-semibold">{name}</h3>
                        <p className="text-md text-gray-600">{data.role}</p>
                        <p className="w-50 text-sm text-gray-800">{data.introduce}</p>
                    </div>
                </li>
            ))}
        </ul>
    );
}

export default StaffList;