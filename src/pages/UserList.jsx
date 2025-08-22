import { useState, useEffect, useContext } from 'react'
import { Button, Table, Row, Col, Spin, Form, Modal, Space } from 'antd';
import { EditOutlined } from "@ant-design/icons";
import { CustomUserForm } from './components/Form'
import axios from 'axios';
import { Link } from 'react-router-dom'
import { AuthContext } from './components/AuthContext';

export default function UserList() {
    const [userList, setUserList] = useState([]) //State của danh sách người dùng
    const [loading, setLoading] = useState(true) //State của trạng thái load
    const [edit, setEdit] = useState(false) //State của trạng thái edit (có đang chỉnh sửa thông tin người dùng hay không)
    const [isModalOpen, setIsModalOpen] = useState(false) //State của phần modal (có đang mở để thêm/chỉnh sửa thông tin người dùng hay không)
    const [record, setRecord] = useState({}) //State của người dùng đang chỉnh sửa
    const [form] = Form.useForm()
    const { isAdmin } = useContext(AuthContext)


    //Đoạn lấy dữ liệu danh sách người dùng từ API
    const fetchUserData = async () => {
        try {
            const response = await axios.get("https://jsonplaceholder.typicode.com/users")
            setUserList(response.data)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        fetchUserData();
    }, [])

    //Đoạn xóa người dùng trên danh sách (tạm thời, không xóa trên API)
    const deleteUser = (id) => {
        setUserList(userList.filter((user) => user.id !== id))
    }

    //Đoạn điền sẵn thông tin người dùng vào form
    useEffect(() => {
        if (edit) {
            form.setFieldsValue(record);
        } else {
            form.resetFields();
        }
    }, [edit, record, isModalOpen]);

    if (loading) {
        return (
            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "100vh"
                }}>
                <Spin />
            </div>
        )
    }

    //Các cột của bảng danh sách
    const columns = [
        {
            title: "Id",
            dataIndex: "id",
            key: "id",
        },
        {
            title: "Name",
            dataIndex: "name",
            key: "name",
            render: (val, record) => <Link to={`/UserDetails/${record.id}`}>{val}</Link>
        },
        {
            title: "Email",
            dataIndex: "email",
            key: "email",
        },
        {
            title: "Phone",
            dataIndex: "phone",
            key: "phone",
        },
        {
            title: "Website",
            dataIndex: "website",
            key: "website",
        },
        {
            title: "Action",
            key: "action",
            render: (_, record) => (
                <>
                    <Button type='primary' onClick={() => deleteUser(record.id)}>Delete</Button>
                    <Space size="middle" style={{ marginLeft: "12.5px" }}>
                        <Button
                            icon={<EditOutlined />}
                            onClick={() => {
                                setEdit(true);
                                setIsModalOpen(true);
                                setRecord(record);
                            }}
                        />
                    </Space>
                </>
            )
        }
    ]
    if (!isAdmin) {
        columns.pop()
    }

    return (
        <>
            <Row justify="center">
                <Col span={6}>
                    <h1 style={{ paddingLeft: "75px" }}>{isAdmin ? "(Admin)" : "(User)"} User List </h1>
                    <div style={{ paddingBottom: "12.5px", paddingLeft: "100px" }}>
                        <Button type='link' href='/'>Login</Button>
                        <Button type='link' href='/ProductList'>Product List</Button>
                    </div>
                </Col>
            </Row>
            <Table rowKey={'id'} columns={columns} dataSource={userList} />
            {isAdmin && (
                <Button
                    onClick={() => {
                        setEdit(false);
                        setIsModalOpen(true);
                    }}
                >
                    Thêm người dùng
                </Button>
            )}
            <Modal
                title={`${edit ? "Chỉnh sửa người dùng" : "Thêm mới người dùng"}`}
                open={isModalOpen}
                footer={null}
            >
                <CustomUserForm
                    form={form}
                    setIsModalOpen={setIsModalOpen}
                    id={record.id}
                    setUserList={setUserList}
                    userList={userList}
                    edit={edit}
                />
            </Modal>
        </>
    )
}
