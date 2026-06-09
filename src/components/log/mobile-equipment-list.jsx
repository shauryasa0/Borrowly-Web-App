import EquipmentCard from '../equipment-card';

export default function MobileEquipmentList(props) {
  const mobileRecordElements = props.equipment.map((item) => {
    return <EquipmentCard key={item.id} item={item} />;
  });

  return (
    <ul className="mobile-record-list">
      {mobileRecordElements}
    </ul>
  );
}
