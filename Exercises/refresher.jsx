export default function Dashboard() {

    const studentObj = {
        name: 'Davi',
        age: 17,
        city: 'Trumbull',
        subjects: ['Math', 'English', 'Music']
    }

    return (
        <>
            <StudentProfile obj={studentObj} />
            <SubjectList obj={studentObj} />
        </>
    )
}

function StudentProfile({obj}) {
    return (
        <div>
            <h2>{obj.name}</h2>
            <h3>{obj.age}</h3>
            <h3>{obj.city}</h3>
        </div>
    )
}

function SubjectList({obj}) {
    return (
        <ul>
            {obj.subjects.length > 0 ? obj.subjects.map(subject => (
                <li key={subject} >{subject}</li>
            )) : 'No Subjects Available'}
        </ul>
    )
}