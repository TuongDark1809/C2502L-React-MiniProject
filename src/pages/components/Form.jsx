import { Button, Row, Col, Form, Input } from 'antd';
import { SaveOutlined } from "@ant-design/icons";

export function CustomUserForm(prop) {
    const maxId = prop.userList.reduce((max, u) => Math.max(max, u.id), 0)

    return (
        <Form
            layout="vertical"
            form={prop.form}
            onFinish={(values) => {
                console.log(values)
                prop.setIsModalOpen(false)
                if (prop.edit === true) {
                    prop.setUserList(prevUser =>
                        prevUser.map(user =>
                            user.id === prop.id ? {
                                ...user,
                                name: values.name,
                                email: values.email,
                                phone: values.phone,
                                website: values.website,
                            } : user))
                } else {
                    prop.setUserList(prevUser => [...prevUser, {
                        id: maxId + 1,
                        name: values.name,
                        email: values.email,
                        phone: values.phone,
                        website: values.website,
                    }])
                }
            }}
        >
            <Row gutter={[24, 1]}>
                <Col xs={24} md={12}>
                    <Form.Item
                        label="Name"
                        name="name"
                        rules={[{ required: true }]}
                    >
                        <Input placeholder="Type in your name..." />
                    </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                    <Form.Item
                        label="Email"
                        name="email"
                    >
                        <Input placeholder="Type in your email..." />
                    </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                    <Form.Item
                        label="Phone"
                        name="phone"
                    >
                        <Input placeholder="Type in your phone number..." />
                    </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                    <Form.Item
                        label="Website"
                        name="website"
                    >
                        <Input placeholder="Type in your website's name..." />
                    </Form.Item>
                </Col>
            </Row>
            <Form.Item>
                <Button
                    type="primary"
                    htmlType="submit"
                    icon={<SaveOutlined />}
                >
                    Submit
                </Button>
            </Form.Item>
        </Form>
    )
}

export function CustomProductForm(prop) {
    const maxId = prop.productList.reduce((max, u) => Math.max(max, u.id), 0)

    return (
        <Form
            layout="vertical"
            form={prop.form}
            onFinish={(values) => {
                console.log(values)
                prop.setIsModalOpen(false)
                if (prop.edit === true) {
                    prop.setProductList(prevProduct =>
                        prevProduct.map(product =>
                            product.id === prop.id ? {
                                ...product,
                                title: values.title,
                                price: values.price,
                                category: values.category,
                            } : product))
                } else {
                    prop.setProductList(prevProduct => [...prevProduct, {
                        id: maxId + 1,
                        title: values.title,
                        price: values.price,
                        category: values.category,
                    }])
                }
            }}
        >
            <Row gutter={[24, 1]}>
                <Col xs={24} md={12}>
                    <Form.Item
                        label="Title"
                        name="title"
                        rules={[{ required: true }]}
                    >
                        <Input placeholder="Type in your product's title..." />
                    </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                    <Form.Item
                        label="Price"
                        name="price"
                    >
                        <Input placeholder="Type in your product's price..." />
                    </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                    <Form.Item
                        label="Category"
                        name="category"
                    >
                        <Input placeholder="Type in your product's category..." />
                    </Form.Item>
                </Col>
            </Row>
            <Form.Item>
                <Button
                    type="primary"
                    htmlType="submit"
                    icon={<SaveOutlined />}
                >
                    Submit
                </Button>
            </Form.Item>
        </Form>
    )
}