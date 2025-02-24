import { Text, View, Button } from 'react-native';
import { authRequired, logoutUser } from '../helpers/authRequired';
import type { User } from 'shared/user';

function Index({ user }: { user: User }) {
    return (
        <View
            style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            <Text>Hello {user.name}!</Text>
            <Button title="Logout" onPress={logoutUser} />
        </View>
    );
}

export default authRequired(Index);
