import { useParams } from 'react-router-dom';

export default function Board() {
  const { id } = useParams();
  return (
    <div className="text-center py-10">
      <h2 className="text-xl font-bold">Board: {id}</h2>
      <p className="text-gray-500 mt-2">🚧 รอคนที่ 2 ทำ Kanban</p>
    </div>
  );
}