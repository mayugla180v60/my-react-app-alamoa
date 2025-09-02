const UserList = ({users}) => {
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}({user.age}歳) </li>
      ))}
    </ul>
  );
};

export default UserList;