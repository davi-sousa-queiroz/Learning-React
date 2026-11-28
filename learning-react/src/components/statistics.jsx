export function StatCard({ title, amount, id, quote, className = '' }) {
    return (
        <div className={`stat-card ${className}`}>
            <div className="top" >
                <p className="title" >{title}</p>
                <p className="id" >{id}</p>
            </div>
            <p className="amount">{amount}</p>
            <div className="quote">{quote}</div>
        </div>
    )
}