import { Employee } from "../Model/EmployeeModel.js";
import { Pagination } from "../Utility/Pagination.js";
import { Response } from "../Utility/Response.js";
import { STATUS_CODE } from "../Utility/StatusCode.js";

const addEmployee = async (req, res) => {
    try {
        // let { id } = req?.user;
        let { name = "", email = "", role = "", salary = 0 } = req?.body;

        if (!name || !email || !role) {
            return res
                .status(STATUS_CODE.badRequest)
                .json(
                    Response(
                        `Required fields are missing.`,
                        null,
                        true,
                        STATUS_CODE.badRequest
                    )
                );
        }

        if (salary <= 0) {
            return res
                .status(STATUS_CODE.badRequest)
                .json(
                    Response(
                        `Invalid salary.`,
                        null,
                        true,
                        STATUS_CODE.badRequest
                    )
                );
        }

        const checkEmail = await Employee.findOne({
            email, status: true
        }).lean();

        if (checkEmail) {
            return res
                .status(STATUS_CODE.badRequest)
                .json(
                    Response(
                        `${email} already exist, Try another email.`,
                        null,
                        true,
                        STATUS_CODE.badRequest
                    )
                );
        }

        let Data = {
            name, email, role, salary,
            // updated_by: id,
            // created_by: id,
        };

        const newData = new Employee(Data);
        await newData.save();

        return res
            .status(STATUS_CODE.success)
            .json(
                Response("Employee added successfully.", null, true, STATUS_CODE.success)
            );
    } catch (error) {
        console.log(error)
        return res
            .status(STATUS_CODE.internalServerError)
            .json(
                Response(
                    "Internal server error, Please try again",
                    null,
                    true,
                    STATUS_CODE.internalServerError
                )
            );
    }
};

const updateEmployee = async (req, res) => {
    try {
        let { id } = req.query;

        if (!id) {
            return res
                .status(STATUS_CODE.badRequest)
                .json(
                    Response(
                        `ID is missing, Try again`,
                        null,
                        true,
                        STATUS_CODE.badRequest
                    )
                );
        }

        if (req?.body?.email) {
            const checkEmail = await Employee.findOne({
                _id: { $ne: id },
                status: true,
                email: req?.body?.email,
            }).lean();

            if (checkEmail) {
                return res
                    .status(STATUS_CODE.badRequest)
                    .json(
                        Response(
                            `${req?.body?.email} already exist, Try another email.`,
                            null,
                            true,
                            STATUS_CODE.badRequest
                        )
                    );
            }
        }

        await Employee.findOneAndUpdate(
            { _id: id, status: true },
            { $set: req.body },
            { new: true, runValidators: true }
        );

        return res
            .status(STATUS_CODE.success)
            .json(
                Response(
                    "Employee updated successfully",
                    null,
                    true,
                    STATUS_CODE.success
                )
            );
    } catch (error) {
        return res
            .status(STATUS_CODE.internalServerError)
            .json(
                Response(
                    "Internal server error, Please try again",
                    null,
                    true,
                    STATUS_CODE.internalServerError
                )
            );
    }
};

const getallEmployee = async (req, res) => {
    try {
        let { page = 1, limit = 10, sort, search } = req.query;
        const { skip } = Pagination(page, limit);

        const query = { status: true };

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } },
                { role: { $regex: search, $options: "i" } },
            ];
        }

        const [results, totalCount] = await Promise.all([
            Employee.find(query).select("name email role salary")
                .skip(skip)
                .limit(Number(limit))
                .sort({ createdAt: sort === "ASC" ? 1 : sort === "DESC" ? -1 : -1 })
                .lean(),
            Employee.countDocuments(query),
        ]);

        const resData = {
            totalCount,
            totalPages: Math.ceil(totalCount / limit),
            data: results,
        };

        return res
            .status(STATUS_CODE.success)
            .json(
                Response(
                    "Employee fetched successfully",
                    resData,
                    true,
                    STATUS_CODE.success
                )
            );
    } catch (error) {
        return res
            .status(STATUS_CODE.internalServerError)
            .json(
                Response(
                    "Internal server error, Please try again",
                    null,
                    false,
                    STATUS_CODE.internalServerError
                )
            );
    }
};

const deleteEmployee = async (req, res) => {
    try {
        let { id } = req.query;

        if (!id) {
            return res
                .status(STATUS_CODE.badRequest)
                .json(
                    Response(
                        `ID is missing, Try again`,
                        null,
                        true,
                        STATUS_CODE.badRequest
                    )
                );
        }

        let findExist = await Employee.findOne({ _id: id, status: false })

        if (findExist) {
            return res
                .status(STATUS_CODE.badRequest)
                .json(
                    Response(
                        `This employee is already deleted`,
                        null,
                        true,
                        STATUS_CODE.badRequest
                    )
                );
        }

        await Employee.findOneAndUpdate(
            { _id: id, status: true },
            { $set: { status: false } },
            { new: true, runValidators: true }
        );

        return res
            .status(STATUS_CODE.success)
            .json(
                Response(
                    "Employee deleted successfully",
                    null,
                    true,
                    STATUS_CODE.success
                )
            );
    } catch (error) {
        return res
            .status(STATUS_CODE.internalServerError)
            .json(
                Response(
                    "Internal server error, Please try again",
                    null,
                    true,
                    STATUS_CODE.internalServerError
                )
            );
    }
};

export {
    addEmployee,
    getallEmployee,
    updateEmployee,
    deleteEmployee,
};
