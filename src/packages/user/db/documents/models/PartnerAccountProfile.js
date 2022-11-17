import mongoose from 'mongoose';

import PartnerAccountProfiles from '../schemas/PartnerAccountProfileSchema';

class PartnerAccountProfile {
    getPartnerAccountProfileById(id) {
        return PartnerAccountProfiles.findById(id);
    }

    getPartnerAccountProfile(query) {
        return PartnerAccountProfiles.findOne({}, {partnerAccountProfile: {$elemMatch: query}});
    }

    getPartnerAccountProfiles(query, modelName,partnerAccountId) {
        if (modelName === '') return PartnerAccountProfiles.find({}, {_id: 1});
        console.log(partnerAccountId, '--partnerAccountId');
        return PartnerAccountProfiles.find({partnerAccountId}, {[modelName]: {$elemMatch: query}});
        // return PartnerAccountProfiles.aggregate([
        //     // { $match: { partnerAccountProfile: {$elemMatch: query} } },
        //     {
        //         $project: {
        //             $filter: {
        //                 input: "$partnerAccountProfile",
        //                 as: "partnerAccountProfile",
        //                 cond: query
        //             },
        //             partnerAccountProfile: {firstName: 1, lastName: 1}
        //         }
        //     }
        // ]);
    }

    async createPartnerAccountProfile(data) {
        const partnerAccountId = data.partnerAccountId;
        const partnerAccountProfile = await PartnerAccountProfiles.findOne({partnerAccountId});
        console.log("partnerAccountProfile ----,",partnerAccountProfile);
        if (!partnerAccountProfile) {
            const agencySchema = new PartnerAccountProfiles({
                partnerAccountId,
                partnerAccountBasicProfiles: [],
                partnerAccountAgencyDetailedProfiles: [],
            });
            await agencySchema.save(); 
        }
        data._id = new mongoose.Types.ObjectId();
        return PartnerAccountProfiles.updateOne({partnerAccountId}, {$push: {[data.document]: data}});
    }

    updatePartnerAccountProfile(id, data) {
        data._id = new mongoose.Types.ObjectId(id);
        return PartnerAccountProfiles.update({}, {$set: {"partnerAccountProfile.$[elem]": data}}, {arrayFilters: [{"elem._id": mongoose.Types.ObjectId(id)}]});
    }

    deletePartnerAccountProfile(id) {
        return PartnerAccountProfiles.update({}, {$pull: {partnerAccountProfile: {_id: mongoose.Types.ObjectId(id)}}});
    }
}

export const partnerAccountProfile = new PartnerAccountProfile();
