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
            <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 10 }}>
                Hello {user.name ? user.name : user.email}!
            </Text>
            <Button title="Logout" onPress={logoutUser} />
        </View>
    );
}

export default authRequired(Index);
