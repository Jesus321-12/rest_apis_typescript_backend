import {Router} from 'express'
import {body, param} from 'express-validator'
import { createProduct, updateProduct, updateAvailability, deleteProduct } from './handlers/product'
import { handleInputErrors } from './middleware/index'
import { getProducts, getProductById } from './handlers/product'


const router = Router()

/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           description: The Product ID
 *           example: 1
 *         name:
 *           type: string
 *           description: The Product name
 *           example: "Laptop"
 *         price:
 *           type: number
 *           description: The Product price
 *           example: 300
 *         availability:
 *           type: boolean
 *           description: The Product availability
 *           example: true
 */

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Get a list of products
 *     tags:
 *       - Products
 *     description: Return a list of products
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 */

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Get a product by ID
 *     tags:
 *       - Products
 *     description: Return a product based on its unique ID
 *     parameters:
 *       - in: path
 *         name: id
 *         description: The ID of the product to retrieve
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Successful Response
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Product not found
 *       400:
 *         description: Bad Request - Invalid ID supplied
 */ 

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Create a new product
 *     tags:
 *       - Products
 *     description: Returns a new record in the database
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Monitor curvo 50 pulgadas"
 *               price:
 *                 type: number
 *                 example: 500
 *     responses:
 *       201:
 *         description: Product created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Bad Request - Invalid input data
 */

/**
 * @swagger
 * /api/products/{id}:
 *   put:
 *     summary: Update a product with user input
 *     tags:
 *       - Products
 *     description: Returns the updated product
 *     parameters:
 *       - in: path
 *         name: id
 *         description: The ID of the product to retrieve
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Monitor curvo 50 pulgadas"
 *               price:
 *                 type: number
 *                 example: 500
 *               availability:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Product updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Bad Request - Invalid input data or invalid ID supplied
 *       404:
 *         description: Product not found
 */


//Rounting
router.get('/', getProducts )
router.get('/:id',
    param('id').isInt().withMessage('ID no valido'),
        handleInputErrors,
     getProductById )

router.post('/',
    
    //Validacion
    body('name').notEmpty().withMessage('El nombre del producto no puede estar vacio'),
    body('price').isNumeric().withMessage('Valor no valido')
                .notEmpty().withMessage('El precio del producto no puede estar vacio')
                .custom(value => value > 0).withMessage('Precio no valido'),
                handleInputErrors,
                        
    createProduct)

router.put('/:id', 
    param('id').isInt().withMessage('ID no valido'),
     body('name').notEmpty().withMessage('El nombre del producto no puede estar vacio'),
    body('price').isNumeric().withMessage('Valor no valido')
                .notEmpty().withMessage('El precio del producto no puede estar vacio')
                .custom(value => value > 0).withMessage('Precio no valido'),
                body('availability')
                .isBoolean().withMessage('Valor para disponibilidad no valido'),
                handleInputErrors,
    updateProduct)

/**
 * @swagger
 * /api/products/{id}:
 *   patch:
 *     summary: Update the availability of a product
 *     tags:
 *       - Products
 *     description: Returns the updated product with the new availability status
 *     parameters:
 *       - in: path
 *         name: id
 *         description: The ID of the product to update
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Product availability updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Bad Request - Invalid ID
 *       404:
 *         description: Product not found
 */


router.patch('/:id',
    param('id').isInt().withMessage('ID no valido'),
    handleInputErrors,
    updateAvailability)



/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     summary: Delete a product
 *     tags:
 *       - Products
 *     description: Deletes a product by its ID
 *     parameters:
 *       - in: path
 *         name: id
 *         description: The ID of the product to delete
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Product deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: string
 *               value: "Producto Eliminado"
 *       400:
 *         description: Bad Request - Invalid ID
 *       404:
 *         description: Product not found
 */


router.delete('/:id', 
    param('id').isInt().withMessage('ID no valido'),
    handleInputErrors,
    deleteProduct)

export default router
