import Site from '../../../components/Site';
import {notFound} from 'next/navigation';
const sections=['about','services','events','portfolio','links','news','contact'];
export default async function SectionPage({params}){
 const {section,item}=await params;
 if(!sections.includes(section)||item?.length>1||((section==='about'||section==='contact')&&item?.length))notFound();
 return <Site pageSection={section} itemId={item?.[0]||null}/>;
}
