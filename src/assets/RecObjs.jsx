import { useNavigate } from 'react-router-dom';

function Recebe() {
    const navigate = useNavigate();

    const pages = [
        { name: 'Home', path: '/' },
        { name: 'Picolo', path: '/picolo' },
        { name: 'Tasks', path: '/tasks' }
    ];

    return (
        <div>
            {pages.map((page) => (
                <button
                    key={page.name}
                    className="bg-slate-900 m-2 p-2 rounded"
                    onClick={() => navigate(page.path)}
                >
                    {page.name}
                </button>
            ))}
        </div>
    );
}

export default Recebe;