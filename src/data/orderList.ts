import natali from '../assets/images/avatars/natali.png'
import kate from '../assets/images/avatars/kate.png';
import drew from '../assets/images/avatars/drew.png';
import orlando from '../assets/images/avatars/orlando.png';
import andi from '../assets/images/avatars/andi.png';

type UserInfo = {
    icon: string;
    name: string;
};

type Order = {
    orderId: string;
    userInfo: UserInfo;
    project: string;
    address: string;
    date: string;
    status: string;
};

export const orderList: Order[] = [
    { orderId: '#CM9801', userInfo: { icon: natali, name: 'Natali Craig' }, project: 'Landing Page', address: 'Meadow Lane Oakland', date: 'Just now', status: 'In Progress' },
    { orderId: '#CM9802', userInfo: { icon: kate, name: 'Kate Morrison' }, project: 'CRM Admin pages', address: 'Larry San Francisco', date: 'A minute ago', status: 'Complete' },
    { orderId: '#CM9803', userInfo: { icon: drew, name: 'Drew Cano' }, project: 'Client Project', address: 'Bagwell Avenue Ocala', date: '1 hour ago', status: 'Pending' },
    { orderId: '#CM9804', userInfo: { icon: orlando, name: 'Orlando Diggs' }, project: 'Admin Dashboard', address: 'Washburn Baton Rouge', date: 'Yesterday', status: 'Approved' },
    { orderId: '#CM9805', userInfo: { icon: andi, name: 'Andi Lane' }, project: 'App Landing Page', address: 'Nest Lane Olivette', date: 'Feb 2, 2025', status: 'Rejected' },
    { orderId: '#CM9801', userInfo: { icon: natali, name: 'Natali Craig' }, project: 'Landing Page', address: 'Meadow Lane Oakland', date: 'Just now', status: 'In Progress' },
    { orderId: '#CM9802', userInfo: { icon: kate, name: 'Kate Morrison' }, project: 'CRM Admin pages', address: 'Larry San Francisco', date: 'A minute ago', status: 'Complete' },
    { orderId: '#CM9803', userInfo: { icon: drew, name: 'Drew Cano' }, project: 'Client Project', address: 'Bagwell Avenue Ocala', date: '1 hour ago', status: 'Pending' },
    { orderId: '#CM9804', userInfo: { icon: orlando, name: 'Orlando Diggs' }, project: 'Admin Dashboard', address: 'Washburn Baton Rouge', date: 'Yesterday', status: 'Approved' },
    { orderId: '#CM9805', userInfo: { icon: andi, name: 'Andi Lane' }, project: 'App Landing Page', address: 'Nest Lane Olivette', date: 'Feb 2, 2025', status: 'Rejected' },
    { orderId: '#CM9801', userInfo: { icon: natali, name: 'Natali Craig' }, project: 'Landing Page', address: 'Meadow Lane Oakland', date: 'Just now', status: 'In Progress' },
    { orderId: '#CM9802', userInfo: { icon: kate, name: 'Kate Morrison' }, project: 'CRM Admin pages', address: 'Larry San Francisco', date: 'A minute ago', status: 'Complete' },
    { orderId: '#CM9803', userInfo: { icon: drew, name: 'Drew Cano' }, project: 'Client Project', address: 'Bagwell Avenue Ocala', date: '1 hour ago', status: 'Pending' },
    { orderId: '#CM9804', userInfo: { icon: orlando, name: 'Orlando Diggs' }, project: 'Admin Dashboard', address: 'Washburn Baton Rouge', date: 'Yesterday', status: 'Approved' },
    { orderId: '#CM9805', userInfo: { icon: andi, name: 'Andi Lane' }, project: 'App Landing Page', address: 'Nest Lane Olivette', date: 'Feb 2, 2025', status: 'Rejected' },
    { orderId: '#CM9801', userInfo: { icon: natali, name: 'Natali Craig' }, project: 'Landing Page', address: 'Meadow Lane Oakland', date: 'Just now', status: 'In Progress' },
    { orderId: '#CM9802', userInfo: { icon: kate, name: 'Kate Morrison' }, project: 'CRM Admin pages', address: 'Larry San Francisco', date: 'A minute ago', status: 'Complete' },
    { orderId: '#CM9803', userInfo: { icon: drew, name: 'Drew Cano' }, project: 'Client Project', address: 'Bagwell Avenue Ocala', date: '1 hour ago', status: 'Pending' },
    { orderId: '#CM9804', userInfo: { icon: orlando, name: 'Orlando Diggs' }, project: 'Admin Dashboard', address: 'Washburn Baton Rouge', date: 'Yesterday', status: 'Approved' },
    { orderId: '#CM9805', userInfo: { icon: andi, name: 'Andi Lane' }, project: 'App Landing Page', address: 'Nest Lane Olivette', date: 'Feb 2, 2025', status: 'Rejected' },
    { orderId: '#CM9801', userInfo: { icon: natali, name: 'Natali Craig' }, project: 'Landing Page', address: 'Meadow Lane Oakland', date: 'Just now', status: 'In Progress' },
    { orderId: '#CM9802', userInfo: { icon: kate, name: 'Kate Morrison' }, project: 'CRM Admin pages', address: 'Larry San Francisco', date: 'A minute ago', status: 'Complete' },
    { orderId: '#CM9803', userInfo: { icon: drew, name: 'Drew Cano' }, project: 'Client Project', address: 'Bagwell Avenue Ocala', date: '1 hour ago', status: 'Pending' },
    { orderId: '#CM9804', userInfo: { icon: orlando, name: 'Orlando Diggs' }, project: 'Admin Dashboard', address: 'Washburn Baton Rouge', date: 'Yesterday', status: 'Approved' },
    { orderId: '#CM9805', userInfo: { icon: andi, name: 'Andi Lane' }, project: 'App Landing Page', address: 'Nest Lane Olivette', date: 'Feb 2, 2025', status: 'Rejected' },
    { orderId: '#CM9801', userInfo: { icon: natali, name: 'Natali Craig' }, project: 'Landing Page', address: 'Meadow Lane Oakland', date: 'Just now', status: 'In Progress' },
    { orderId: '#CM9802', userInfo: { icon: kate, name: 'Kate Morrison' }, project: 'CRM Admin pages', address: 'Larry San Francisco', date: 'A minute ago', status: 'Complete' },
    { orderId: '#CM9803', userInfo: { icon: drew, name: 'Drew Cano' }, project: 'Client Project', address: 'Bagwell Avenue Ocala', date: '1 hour ago', status: 'Pending' },
    { orderId: '#CM9804', userInfo: { icon: orlando, name: 'Orlando Diggs' }, project: 'Admin Dashboard', address: 'Washburn Baton Rouge', date: 'Yesterday', status: 'Approved' },
    { orderId: '#CM9805', userInfo: { icon: andi, name: 'Andi Lane' }, project: 'App Landing Page', address: 'Nest Lane Olivette', date: 'Feb 2, 2025', status: 'Rejected' },
    { orderId: '#CM9801', userInfo: { icon: natali, name: 'Natali Craig' }, project: 'Landing Page', address: 'Meadow Lane Oakland', date: 'Just now', status: 'In Progress' },
    { orderId: '#CM9802', userInfo: { icon: kate, name: 'Kate Morrison' }, project: 'CRM Admin pages', address: 'Larry San Francisco', date: 'A minute ago', status: 'Complete' },
    { orderId: '#CM9803', userInfo: { icon: drew, name: 'Drew Cano' }, project: 'Client Project', address: 'Bagwell Avenue Ocala', date: '1 hour ago', status: 'Pending' },
    { orderId: '#CM9804', userInfo: { icon: orlando, name: 'Orlando Diggs' }, project: 'Admin Dashboard', address: 'Washburn Baton Rouge', date: 'Yesterday', status: 'Approved' },
    { orderId: '#CM9805', userInfo: { icon: andi, name: 'Andi Lane' }, project: 'App Landing Page', address: 'Nest Lane Olivette', date: 'Feb 2, 2025', status: 'Rejected' },
    { orderId: '#CM9801', userInfo: { icon: natali, name: 'Natali Craig' }, project: 'Landing Page', address: 'Meadow Lane Oakland', date: 'Just now', status: 'In Progress' },
    { orderId: '#CM9802', userInfo: { icon: kate, name: 'Kate Morrison' }, project: 'CRM Admin pages', address: 'Larry San Francisco', date: 'A minute ago', status: 'Complete' },
    { orderId: '#CM9803', userInfo: { icon: drew, name: 'Drew Cano' }, project: 'Client Project', address: 'Bagwell Avenue Ocala', date: '1 hour ago', status: 'Pending' },
    { orderId: '#CM9804', userInfo: { icon: orlando, name: 'Orlando Diggs' }, project: 'Admin Dashboard', address: 'Washburn Baton Rouge', date: 'Yesterday', status: 'Approved' },
    { orderId: '#CM9805', userInfo: { icon: andi, name: 'Andi Lane' }, project: 'App Landing Page', address: 'Nest Lane Olivette', date: 'Feb 2, 2025', status: 'Rejected' },
    { orderId: '#CM9801', userInfo: { icon: natali, name: 'Natali Craig' }, project: 'Landing Page', address: 'Meadow Lane Oakland', date: 'Just now', status: 'In Progress' },
    { orderId: '#CM9802', userInfo: { icon: kate, name: 'Kate Morrison' }, project: 'CRM Admin pages', address: 'Larry San Francisco', date: 'A minute ago', status: 'Complete' },
    { orderId: '#CM9803', userInfo: { icon: drew, name: 'Drew Cano' }, project: 'Client Project', address: 'Bagwell Avenue Ocala', date: '1 hour ago', status: 'Pending' },
    { orderId: '#CM9804', userInfo: { icon: orlando, name: 'Orlando Diggs' }, project: 'Admin Dashboard', address: 'Washburn Baton Rouge', date: 'Yesterday', status: 'Approved' },
    { orderId: '#CM9805', userInfo: { icon: andi, name: 'Andi Lane' }, project: 'App Landing Page', address: 'Nest Lane Olivette', date: 'Feb 2, 2025', status: 'Rejected' },

];