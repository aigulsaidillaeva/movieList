import { useSetAtom } from 'jotai'
import React from 'react'
import { addBookAtom } from '../model/addBookAtom'
import { Button, Form, Input, Select } from 'antd'

const {Option}=Select;

export const AddBookForm: React.FC  = () => {
    const addBook=useSetAtom(addBookAtom)
    const [form]=Form.useForm()

    const handleFinish=(values:{title:string,author:string, genre:string})=>{
      addBook({
        title:values.title,
        author:values.author,
        genre:values.genre as any,
        read:false
      });
      form.resetFields()
    }
  return (
    <Form  form={form} onFinish={handleFinish} layout="vertical">
      <Form.Item name="title" rules={[{required:true, message:'Введите название книги'}]}>
         <Input placeholder='название'/>
      </Form.Item>

      <Form.Item name='author' rules={[{required:true, message:'Введите автора книги'}]}>
          <Input placeholder='автор'/>
      </Form.Item>

      <Form.Item name='genre' rules={[{required:true, message:'Введите жанр книги'}]}>
          <Select>
            <Option value="fantasy">Фэнтези</Option>
            <Option value="science fiction">Научная фантастика</Option>
            <Option value="detective">Детектив</Option>
            <Option value="thriller">Триллер</Option>
            <Option value="romance">Роман</Option>
            <Option value="horror">Ужасы</Option>
            <Option value="non-fiction">Документальная литература</Option>
            <Option value="historical">Историческая литература</Option>
            <Option value="biography">Биография</Option>
            <Option value="self-help">Саморазвитие</Option>
            <Option value="philosophy">Философия</Option>
            <Option value="psychology">Психология</Option>
          </Select>
      </Form.Item>

      <Form.Item>
        <Button type='primary' htmlType='submit'>
          Добавить книгу
        </Button>
      </Form.Item>
    </Form>
  )
}
