interface WardCardProp{
    ward_name: string;
    ward_no: number;
    landmark: string;
    motto: string;

}

 export default function WardCard({ ward_name, ward_no, landmark, motto }:WardCardProp) {
    return ( 
 <>
 <div className="ward-card">
    <h2>{ward_name}</h2>
    <p>Ward Number:{ward_no}</p>
    <p><strong>landmark:</strong>{landmark}</p>
    <p><em>"{motto}"</em></p>

    </div>
    </> 
    )
}
