import { useState, useEffect, useContext } from 'react'
import { Button, Table, Row, Col, Spin, Form, Modal, Space } from 'antd';
import { EditOutlined } from "@ant-design/icons";
import { CustomProductForm } from './components/Form'
import axios from 'axios';
import { Link } from 'react-router-dom'
import { AuthContext } from './components/AuthContext';

export default function ProductList() {
    const [productList, setProductList] = useState([])
    const [loading, setLoading] = useState(true)
    const [edit, setEdit] = useState(false) //State của trạng thái edit (có đang chỉnh sửa thông tin người dùng hay không)
    const [isModalOpen, setIsModalOpen] = useState(false) //State của phần modal (có đang mở để thêm/chỉnh sửa thông tin người dùng hay không)
    const [record, setRecord] = useState({}) //State của người dùng đang chỉnh sửa
    const [form] = Form.useForm()
    const { isAdmin } = useContext(AuthContext)


    const fetchProductData = async () => {
        try {
            const response = await axios.get("https://fakestoreapi.com/products")
            setProductList(response.data)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        fetchProductData();
    }, [])


    const deleteProduct = (id) => {
        setProductList(productList.filter((product) => product.id !== id))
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

    const columns = [
        {
            title: "id",
            dataIndex: "id",
            key: "id",
        },
        {
            title: "image",
            dataIndex: "image",
            key: "image",
            render: (url) => (
                <img
                    src={url}
                    alt="product"
                    style={{ width: "50px", height: "50px", objectFit: "cover" }}
                />
            )

        },
        {
            title: "title",
            dataIndex: "title",
            key: "title",
            render: (val, record) => <Link to={`/ProductDetails/${record.id}`}>{val}</Link>
        },
        {
            title: "price",
            dataIndex: "price",
            key: "price",
        },
        {
            title: "category",
            dataIndex: "category",
            key: "category",
        },
        {
            title: "action",
            key: "action",
            render: (_, record) => (
                <>
                    <Button type='primary' onClick={() => deleteProduct(record.id)}>Delete</Button>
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
                    <h1 style={{ paddingLeft: "75px" }}> {isAdmin ? "(Admin)" : "(User)"} Product List</h1>
                    <div style={{ paddingBottom: "12.5px", paddingLeft: "125px" }}>
                        <Button type='link' href='/'>Login</Button>
                        <Button type='link' href='/UserList'>User List</Button>
                    </div>
                </Col>
            </Row>
            <Table rowKey={'id'} columns={columns} dataSource={productList} />
            {isAdmin && (
                <Button
                    onClick={() => {
                        setEdit(false);
                        setIsModalOpen(true);
                    }}
                >
                    Thêm sản phẩm
                </Button>
            )}
            <Modal
                title={`${edit ? "Chỉnh sửa sản phẩm" : "Thêm mới sản phẩm"}`}
                open={isModalOpen}
                footer={null}
            >
                <CustomProductForm
                    form={form}
                    setIsModalOpen={setIsModalOpen}
                    id={record.id}
                    setProductList={setProductList}
                    productList={productList}
                    edit={edit}
                />
            </Modal>
        </>
    )
}