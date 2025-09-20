import Member from '../Models/member.js';
import jwt from 'jsonwebtoken';


export const login = async (req, res) => {
    try {
        const { phone, name } = req.body;

        // Find member by phone number
        const member = await Member.findOne({ phone });

        if (!member) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Verify name matches
        if (member.name.toLowerCase() !== name.toLowerCase()) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Create token
        const token = jwt.sign(
            { memberId: member._id, phone: member.phone },
            process.env.JWT_SecretKey,
            { expiresIn: '7d' }
        );

        // Set cookie
        res.cookie('memberToken', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        // Send response
        res.json({
            message: 'Login successful',
            member: {
                _id: member._id,
                name: member.name,
                phone: member.phone,
                email: member.email,
                membership: member.membership,
                batch: member.batch
            },
            token
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Server error' });
    }
}

export const getMember = async (req, res) => {
    try {
        const member = await Member.findById(req.member.memberId)
            .select('-__v')
            .populate('membership');

        if (!member) {
            return res.status(404).json({ error: 'Member not found' });
        }

        res.json({ member });
    } catch (error) {
        console.error('Get member error:', error);
        res.status(500).json({ error: 'Server error' });
    }
}

export const logout = async (req, res) => {
    res.clearCookie('memberToken');
    res.json({ message: 'Logged out successfully' });
}
